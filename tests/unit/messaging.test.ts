import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from '@guchho/test';

import { createExtensionMessaging } from '../../src/messaging/index.ts';
import type { MessagingRuntime } from '../../src/messaging/index.ts';
import {
  defineExtensionMessaging,
} from '../../src/messaging/root.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import {
  installFakeBrowser,
  resetFakeBrowser,
  uninstallFakeBrowser,
} from '../../src/testing/fake-browser.ts';

interface Protocol {
  add(data: { a: number; b: number }): number;
  greet(name: string): string;
  ping(): string;
  fail(): void;
  asyncValue(): Promise<string>;
}

const { sendMessage, onMessage } = defineExtensionMessaging<Protocol>();

beforeEach(() => {
  installFakeBrowser();
  resetFakeBrowser();
});

afterEach(() => {
  uninstallFakeBrowser();
});

describe('extension messaging', () => {
  it('routes typed requests and responses', async () => {
    const stop = onMessage('add', ({ data }) => data.a + data.b);

    await expect(sendMessage('add', { a: 2, b: 3 })).resolves.toBe(5);
    stop();
  });

  it('supports messages without data and async handlers', async () => {
    const stopPing = onMessage('ping', () => 'pong');
    const stopAsync = onMessage('asyncValue', async () => 'later');

    await expect(sendMessage('ping')).resolves.toBe('pong');
    await expect(sendMessage('asyncValue')).resolves.toBe('later');

    stopPing();
    stopAsync();
  });

  it('sends a single data argument', async () => {
    const stop = onMessage('greet', ({ data }) => `Hello ${data}`);

    await expect(sendMessage('greet', 'Ada')).resolves.toBe('Hello Ada');
    stop();
  });

  it('passes the sender through to handlers', async () => {
    const stop = onMessage('ping', ({ sender }) => sender.id ?? 'missing');

    await expect(sendMessage('ping')).resolves.toBe('fake-extension-id');
    stop();
  });

  it('serializes handler errors', async () => {
    const stop = onMessage('fail', () => {
      throw new BrowserApiError(
        'BROWSER_PERMISSION_DENIED',
        'Permission denied.',
      );
    });

    try {
      await sendMessage('fail');
      throw new Error('expected rejection');
    } catch (error) {
      expect(error).toBeInstanceOf(BrowserApiError);
      expect((error as BrowserApiError).code).toBe(
        'BROWSER_PERMISSION_DENIED',
      );
      expect((error as BrowserApiError).message).toBe('Permission denied.');
    }

    stop();
  });

  it('serializes synchronous handler errors without escaping the listener', async () => {
    const listeners = new Set<
      Parameters<MessagingRuntime['onMessage']['addListener']>[0]
    >();
    const state = { threw: false };
    let response: unknown;

    const runtime: MessagingRuntime = {
      sendMessage<T = unknown>(message: unknown): Promise<T> {
        for (const listener of listeners) {
          try {
            listener(message, { id: 'test' }, (value) => {
              response = value;
            });
          } catch {
            state.threw = true;
          }
        }

        return (async () => {
          await Promise.resolve();
          await Promise.resolve();
          await Promise.resolve();

          return response as T;
        })();
      },
      onMessage: {
        addListener(listener) {
          listeners.add(listener);
        },
        removeListener(listener) {
          listeners.delete(listener);
        },
        hasListener(listener) {
          return listeners.has(listener);
        },
        hasListeners() {
          return listeners.size > 0;
        },
      },
    };
    const messenger = createExtensionMessaging<Protocol>(runtime);
    const stop = messenger.onMessage('fail', () => {
      throw new Error('sync failure');
    });

    await expect(messenger.sendMessage('fail')).rejects.toThrow(
      'sync failure',
    );
    expect(state.threw).toBe(false);

    stop();
  });

  it('stops listening after the unsubscribe function runs', async () => {
    const stop = onMessage('ping', () => 'pong');
    stop();

    await expect(sendMessage('ping')).resolves.toBeUndefined();
  });
});
