import { describe, expect, it } from '@guchho/test';

import { createChromeAdapter } from '../../src/adapters/chrome/index.ts';
import { createFirefoxAdapter } from '../../src/adapters/firefox/index.ts';
import { createTabsApi } from '../../src/api/tabs/index.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import {
  createCallbackMethod,
  createEvent,
} from '../helpers/fakes.ts';

const tab = {
  id: 1,
  index: 0,
  windowId: 1,
  active: true,
  highlighted: true,
  pinned: false,
  incognito: false,
  url: 'https://example.com',
};

function createTabsFixture() {
  const calls: unknown[][] = [];
  const onCreated = createEvent();
  const onUpdated = createEvent();
  const onRemoved = createEvent();
  const onActivated = createEvent();
  const api = {
    tabs: {
      query: createCallbackMethod([tab], calls),
      get: createCallbackMethod(tab, calls),
      create: createCallbackMethod(tab, calls),
      update: createCallbackMethod(tab, calls),
      remove: createCallbackMethod(undefined, calls),
      reload: createCallbackMethod(undefined, calls),
      sendMessage: createCallbackMethod({ ok: true }, calls),
      onCreated,
      onUpdated,
      onRemoved,
      onActivated,
    },
  };

  return {
    calls,
    onCreated,
    onUpdated,
    onRemoved,
    onActivated,
    tabs: createTabsApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    ),
  };
}

describe('tabs module', () => {
  it('queries all or filtered tabs', async () => {
    const { tabs, calls } = createTabsFixture();

    await expect(tabs.query()).resolves.toEqual([tab]);
    expect(calls[0]).toEqual([]);

    const queryInfo = { active: true, currentWindow: true };
    await expect(tabs.query(queryInfo)).resolves.toEqual([tab]);
    expect(calls[1]).toEqual([queryInfo]);
  });

  it('gets, creates, updates, and removes tabs', async () => {
    const { tabs, calls } = createTabsFixture();

    await expect(tabs.get(7)).resolves.toEqual(tab);
    await expect(
      tabs.create({ url: 'https://example.com' }),
    ).resolves.toEqual(tab);
    await expect(
      tabs.update(7, { active: true }),
    ).resolves.toEqual(tab);
    await tabs.remove([7, 8]);

    expect(calls).toEqual([
      [7],
      [{ url: 'https://example.com' }],
      [7, { active: true }],
      [[7, 8]],
    ]);
  });

  it('reloads the active tab by default', async () => {
    const { tabs, calls } = createTabsFixture();

    await tabs.reload();
    await tabs.reload(3);
    await tabs.reload(3, { bypassCache: true });

    expect(calls).toEqual([
      [],
      [3],
      [3, { bypassCache: true }],
    ]);
  });

  it('sends messages to tabs', async () => {
    const { tabs, calls } = createTabsFixture();

    await expect(tabs.sendMessage(7, 'ping')).resolves.toEqual({
      ok: true,
    });
    expect(calls[0]).toEqual([7, 'ping']);
  });

  it('passes tab events through unchanged', () => {
    const {
      tabs,
      onCreated,
      onUpdated,
      onRemoved,
      onActivated,
    } = createTabsFixture();

    expect(tabs.onCreated).toBe(onCreated);
    expect(tabs.onUpdated).toBe(onUpdated);
    expect(tabs.onRemoved).toBe(onRemoved);
    expect(tabs.onActivated).toBe(onActivated);

    let created: unknown = null;
    tabs.onCreated.addListener((value) => {
      created = value;
    });
    onCreated.emit(tab);
    expect(created).toBe(tab);
  });

  it('throws a typed error for a missing method', async () => {
    const api = {
      tabs: {
        query: createCallbackMethod([tab]),
      },
    };
    const tabs = createTabsApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    );

    try {
      await tabs.reload();
      throw new Error('expected rejection');
    } catch (error) {
      expect((error as BrowserApiError).code).toBe(
        'BROWSER_UNSUPPORTED_API',
      );
      expect((error as BrowserApiError).api).toBe('tabs.reload');
    }
  });

  it('exposes official tabs methods, constants, and events', async () => {
    const calls: unknown[][] = [];
    const record =
      (result: unknown) =>
      (...args: unknown[]) => {
        calls.push(args);
        return Promise.resolve(result);
      };
    const onAttached = createEvent();
    const onDetached = createEvent();
    const onHighlighted = createEvent();
    const onMoved = createEvent();
    const onReplaced = createEvent();
    const onZoomChange = createEvent();
    const api = {
      runtime: { id: 'test' },
      tabs: {
        captureVisibleTab: record('data:image/png;base64,AA'),
        connect: (...args: unknown[]) => {
          calls.push(args);
          return { name: 'port' };
        },
        createSplit: record(42),
        detectLanguage: record('en'),
        discard: record(tab),
        duplicate: record(tab),
        getCurrent: record(tab),
        getZoom: record(1.5),
        getZoomSettings: record({ scope: 'per-origin' }),
        goBack: record(undefined),
        goForward: record(undefined),
        group: record(3),
        highlight: record({ id: 1 }),
        move: record([tab]),
        setZoom: record(undefined),
        setZoomSettings: record(undefined),
        ungroup: record(undefined),
        unsplit: record(undefined),
        update: record(tab),
        MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND: 10,
        SPLIT_VIEW_ID_NONE: -1,
        TAB_ID_NONE: -1,
        TAB_INDEX_NONE: -1,
        onAttached,
        onDetached,
        onHighlighted,
        onMoved,
        onReplaced,
        onZoomChange,
      },
    };
    const tabs = createTabsApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    await expect(
      tabs.captureVisibleTab(undefined, { format: 'jpeg', quality: 80 }),
    ).resolves.toBe('data:image/png;base64,AA');
    expect(calls[0]).toEqual([{ format: 'jpeg', quality: 80 }]);
    await tabs.captureVisibleTab(2);
    expect(calls[1]).toEqual([2]);
    expect(tabs.connect(7, { frameId: 0, name: 'test' })).toEqual({
      name: 'port',
    });
    expect(calls[2]).toEqual([7, { frameId: 0, name: 'test' }]);
    await expect(tabs.createSplit([1, 2])).resolves.toBe(42);
    await expect(tabs.detectLanguage()).resolves.toBe('en');
    await expect(tabs.discard(7)).resolves.toEqual(tab);
    await expect(tabs.duplicate(7)).resolves.toEqual(tab);
    await expect(tabs.getCurrent()).resolves.toEqual(tab);
    await expect(tabs.getZoom()).resolves.toBe(1.5);
    await expect(tabs.getZoomSettings()).resolves.toEqual({
      scope: 'per-origin',
    });
    await tabs.goBack();
    await tabs.goForward(7);
    await expect(
      tabs.group({ groupId: 3, tabIds: [7, 8] }),
    ).resolves.toBe(3);
    await expect(
      tabs.highlight({ tabs: [7], windowId: 1 }),
    ).resolves.toEqual({ id: 1 });
    await expect(
      tabs.move([7], { index: 0 }),
    ).resolves.toEqual([tab]);
    await tabs.setZoom(1.25);
    await tabs.setZoom(7, 1.5);
    await tabs.setZoomSettings({ mode: 'automatic' });
    await tabs.setZoomSettings(7, { mode: 'manual' });
    await tabs.ungroup([7]);
    await tabs.unsplit(42);
    await expect(tabs.update({ pinned: true })).resolves.toEqual(tab);

    expect(calls[3]).toEqual([[1, 2]]);
    expect(calls[4]).toEqual([]);
    expect(calls[5]).toEqual([7]);
    expect(calls[6]).toEqual([7]);
    expect(calls[7]).toEqual([]);
    expect(calls[8]).toEqual([]);
    expect(calls[9]).toEqual([]);
    expect(calls[10]).toEqual([]);
    expect(calls[11]).toEqual([7]);
    expect(calls[12]).toEqual([{ groupId: 3, tabIds: [7, 8] }]);
    expect(calls[13]).toEqual([{ tabs: [7], windowId: 1 }]);
    expect(calls[14]).toEqual([[7], { index: 0 }]);
    expect(calls[15]).toEqual([1.25]);
    expect(calls[16]).toEqual([7, 1.5]);
    expect(calls[17]).toEqual([{ mode: 'automatic' }]);
    expect(calls[18]).toEqual([7, { mode: 'manual' }]);
    expect(calls[19]).toEqual([[7]]);
    expect(calls[20]).toEqual([42]);
    expect(calls[21]).toEqual([{ pinned: true }]);

    expect(tabs.MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND).toBe(10);
    expect(tabs.SPLIT_VIEW_ID_NONE).toBe(-1);
    expect(tabs.TAB_ID_NONE).toBe(-1);
    expect(tabs.TAB_INDEX_NONE).toBe(-1);
    expect(tabs.onAttached).toBe(onAttached);
    expect(tabs.onDetached).toBe(onDetached);
    expect(tabs.onHighlighted).toBe(onHighlighted);
    expect(tabs.onMoved).toBe(onMoved);
    expect(tabs.onReplaced).toBe(onReplaced);
    expect(tabs.onZoomChange).toBe(onZoomChange);
  });

  it('normalizes native promise rejections', async () => {
    const cause = new Error('query failed');
    const api = {
      runtime: { id: 'test' },
      tabs: {
        query: () => Promise.reject(cause),
      },
    };
    const tabs = createTabsApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    try {
      await tabs.query();
      throw new Error('expected rejection');
    } catch (error) {
      expect(error).toBeInstanceOf(BrowserApiError);
      expect((error as BrowserApiError).code).toBe('BROWSER_API_FAILED');
      expect((error as BrowserApiError).message).toBe('query failed');
      expect((error as BrowserApiError).api).toBe('tabs.query');
      expect((error as BrowserApiError).cause).toBe(cause);
    }
  });
});
