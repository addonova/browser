import { describe, expect, it } from '@guchho/test';

import { createChromeAdapter } from '../../src/adapters/chrome/index.ts';
import { createFirefoxAdapter } from '../../src/adapters/firefox/index.ts';
import { createRuntimeApi } from '../../src/api/runtime/index.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import { createEvent } from '../helpers/fakes.ts';
import type { ExtensionContext } from '../../src/types/runtime.ts';

const manifest = {
  manifest_version: 3,
  name: 'Test extension',
  version: '1.0.0',
};

function createChromiumFixture() {
  const onMessage = createEvent();
  const onInstalled = createEvent();
  const onStartup = createEvent();
  const onSuspend = createEvent();
  const port = {
    name: 'port',
    postMessage() {},
    disconnect() {},
    onMessage,
    onDisconnect: createEvent(),
  };
  const getContextsCalls: unknown[][] = [];
  const contexts: ExtensionContext[] = [
    {
      contextType: 'BACKGROUND',
      contextId: 'bg',
      tabId: -1,
      frameId: -1,
      windowId: -1,
      incognito: false,
    },
  ];
  const runtimeApi = {
    id: 'test-id',
    lastError: undefined as { message?: string } | undefined,
    getManifest: () => manifest,
    getURL: (path: string) => `chrome-extension://test-id/${path}`,
    setUninstallURL: (url: string, callback: () => void) => {
      void url;
      callback();
    },
    getContexts: (
      filterOrCallback: unknown,
      callback?: (result: ExtensionContext[]) => void,
    ) => {
      if (typeof filterOrCallback === 'function') {
        getContextsCalls.push([]);
        (filterOrCallback as (result: ExtensionContext[]) => void)(contexts);
        return;
      }

      getContextsCalls.push([filterOrCallback]);
      callback?.(contexts);
    },
    sendMessage: (
      message: unknown,
      callback: (response: unknown) => void,
    ) => {
      callback({ echo: message });
    },
    connect: (info?: { name?: string }) => ({
      ...port,
      name: info?.name ?? port.name,
    }),
    onMessage,
    onInstalled,
    onStartup,
    onSuspend,
  };
  const api = { runtime: runtimeApi };

  return {
    api,
    runtimeApi,
    getContextsCalls,
    contexts,
    onMessage,
    onInstalled,
    onStartup,
    onSuspend,
    runtime: createRuntimeApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    ),
  };
}

describe('runtime module', () => {
  it('exposes runtime metadata synchronously', () => {
    const { runtime } = createChromiumFixture();

    expect(runtime.id).toBe('test-id');
    expect(runtime.getManifest()).toBe(manifest);
    expect(runtime.getURL('icons/icon.png')).toBe(
      'chrome-extension://test-id/icons/icon.png',
    );
  });

  it('wraps callback-based messaging in a Promise', async () => {
    const { runtime } = createChromiumFixture();

    await expect(runtime.sendMessage({ hello: 'world' })).resolves.toEqual({
      echo: { hello: 'world' },
    });
  });

  it('wraps setUninstallURL in a Promise', async () => {
    const { runtime } = createChromiumFixture();

    await expect(
      runtime.setUninstallURL('https://example.com/uninstall'),
    ).resolves.toBeUndefined();
  });

  it('gets extension contexts and forwards filters', async () => {
    const { runtime, contexts, getContextsCalls } = createChromiumFixture();
    const filter = { contextTypes: ['BACKGROUND'] as const };

    await expect(runtime.getContexts()).resolves.toEqual(contexts);
    await expect(runtime.getContexts(filter)).resolves.toEqual(contexts);
    expect(getContextsCalls).toEqual([[], [filter]]);
  });

  it('preserves native Promise messaging for Firefox', async () => {
    const contexts: ExtensionContext[] = [
      {
        contextType: 'BACKGROUND',
        contextId: 'bg',
        tabId: -1,
        frameId: -1,
        windowId: -1,
        incognito: false,
      },
    ];
    const getContextsCalls: unknown[][] = [];
    const api = {
      runtime: {
        id: 'test-id',
        getManifest: () => manifest,
        getURL: (path: string) => `moz-extension://test-id/${path}`,
        getContexts: (filter?: unknown) => {
          getContextsCalls.push(filter === undefined ? [] : [filter]);
          return Promise.resolve(contexts);
        },
        sendMessage: (message: unknown) =>
          Promise.resolve({ echo: message }),
        connect: () => ({
          name: 'port',
          postMessage() {},
          disconnect() {},
          onMessage: createEvent(),
          onDisconnect: createEvent(),
        }),
        onMessage: createEvent(),
        onInstalled: createEvent(),
        onStartup: createEvent(),
        onSuspend: createEvent(),
      },
    };
    const runtime = createRuntimeApi(
      createFirefoxAdapter({ api, manifestVersion: 2 }),
    );

    await expect(runtime.sendMessage('ping')).resolves.toEqual({
      echo: 'ping',
    });
    await expect(runtime.getContexts()).resolves.toEqual(contexts);
    expect(runtime.getURL('a.html')).toBe('moz-extension://test-id/a.html');
    expect(getContextsCalls).toEqual([[]]);
  });

  it('returns connection ports', () => {
    const { runtime } = createChromiumFixture();

    expect(runtime.connect({ name: 'background' }).name).toBe(
      'background',
    );
  });

  it('passes events through unchanged', () => {
    const { runtime, onMessage, onInstalled, onStartup, onSuspend } =
      createChromiumFixture();

    expect(runtime.onMessage).toBe(onMessage);
    expect(runtime.onInstalled).toBe(onInstalled);
    expect(runtime.onStartup).toBe(onStartup);
    expect(runtime.onSuspend).toBe(onSuspend);

    let received: unknown = null;
    runtime.onMessage.addListener((message) => {
      received = message;
      return false;
    });
    onMessage.emit('hello', {}, () => {});
    expect(received).toBe('hello');
    expect(onMessage.listenerCount).toBe(1);
  });

  it('normalizes lastError failures', async () => {
    const { runtime, runtimeApi } = createChromiumFixture();
    runtimeApi.lastError = { message: 'Permission denied' };

    try {
      await runtime.sendMessage('test');
      throw new Error('expected rejection');
    } catch (error) {
      expect((error as BrowserApiError).code).toBe(
        'BROWSER_PERMISSION_DENIED',
      );
      expect((error as BrowserApiError).api).toBe('runtime.sendMessage');
    }
  });

  it('throws a typed error for missing runtime events', () => {
    const api = { runtime: { id: 'test-id' } };
    const runtime = createRuntimeApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    );

    expect(() => runtime.onStartup.addListener(() => {})).toThrow(
      /not available/,
    );
  });

  it('exposes lastError from the native runtime namespace', () => {
    const { runtime, runtimeApi } = createChromiumFixture();

    expect(runtime.lastError).toBeUndefined();
    runtimeApi.lastError = { message: 'Something failed' };
    expect(runtime.lastError).toEqual({ message: 'Something failed' });
  });

  it('forwards extensionId overloads for sendMessage and connect', async () => {
    const sendMessageCalls: unknown[][] = [];
    const connectCalls: unknown[][] = [];
    const port = {
      name: 'external',
      postMessage() {},
      disconnect() {},
      onMessage: createEvent(),
      onDisconnect: createEvent(),
    };
    const api = {
      runtime: {
        id: 'test-id',
        sendMessage: (...args: unknown[]) => {
          const callback = args[args.length - 1];
          sendMessageCalls.push(args.slice(0, -1));
          (callback as (response: unknown) => void)({ ok: true });
        },
        connect: (...args: unknown[]) => {
          connectCalls.push(args);
          return port;
        },
      },
    };
    const runtime = createRuntimeApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    );

    await expect(
      runtime.sendMessage('other-id', { hello: 'world' }),
    ).resolves.toEqual({ ok: true });
    await expect(
      runtime.sendMessage('other-id', { hello: 'world' }, {
        includeTlsChannelId: true,
      }),
    ).resolves.toEqual({ ok: true });
    await expect(
      runtime.sendMessage('ping', { includeTlsChannelId: true }),
    ).resolves.toEqual({ ok: true });
    expect(sendMessageCalls).toEqual([
      ['other-id', { hello: 'world' }],
      ['other-id', { hello: 'world' }, { includeTlsChannelId: true }],
      ['ping', { includeTlsChannelId: true }],
    ]);

    expect(runtime.connect('other-id', { name: 'external' })).toBe(port);
    expect(runtime.connect('other-id')).toBe(port);
    expect(connectCalls).toEqual([
      ['other-id', { name: 'external' }],
      ['other-id'],
    ]);
  });
});
