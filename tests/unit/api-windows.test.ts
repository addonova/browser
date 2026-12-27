import { describe, expect, it } from '@guchho/test';

import { createChromeAdapter } from '../../src/adapters/chrome/index.ts';
import { createFirefoxAdapter } from '../../src/adapters/firefox/index.ts';
import { createWindowsApi } from '../../src/api/windows/index.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import { createCallbackMethod, createEvent } from '../helpers/fakes.ts';

const window = {
  id: 1,
  focused: true,
  type: 'normal',
  state: 'normal',
};

function createWindowsFixture() {
  const calls: unknown[][] = [];
  const onCreated = createEvent();
  const onRemoved = createEvent();
  const onFocusChanged = createEvent();
  const api = {
    windows: {
      getCurrent: createCallbackMethod(window, calls),
      create: createCallbackMethod(window, calls),
      update: createCallbackMethod(window, calls),
      remove: createCallbackMethod(undefined, calls),
      getAll: createCallbackMethod([window], calls),
      onCreated,
      onRemoved,
      onFocusChanged,
    },
  };

  return {
    calls,
    onCreated,
    onRemoved,
    onFocusChanged,
    windows: createWindowsApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    ),
  };
}

describe('windows module', () => {
  it('reads the current window', async () => {
    const { windows, calls } = createWindowsFixture();

    await expect(windows.getCurrent()).resolves.toEqual(window);
    await expect(
      windows.getCurrent({ populate: true }),
    ).resolves.toEqual(window);

    expect(calls).toEqual([[], [{ populate: true }]]);
  });

  it('creates, updates, and removes windows', async () => {
    const { windows, calls } = createWindowsFixture();

    await expect(
      windows.create({ url: 'popup.html', type: 'popup' }),
    ).resolves.toEqual(window);
    await expect(
      windows.update(1, { focused: true }),
    ).resolves.toEqual(window);
    await windows.remove(1);

    expect(calls).toEqual([
      [{ url: 'popup.html', type: 'popup' }],
      [1, { focused: true }],
      [1],
    ]);
  });

  it('lists all windows', async () => {
    const { windows } = createWindowsFixture();

    await expect(windows.getAll()).resolves.toEqual([window]);
  });

  it('throws a typed error for a missing method', async () => {
    const api = { windows: { getCurrent: createCallbackMethod(window) } };
    const windows = createWindowsApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    );

    try {
      await windows.remove(1);
      throw new Error('expected rejection');
    } catch (error) {
      expect((error as BrowserApiError).code).toBe(
        'BROWSER_UNSUPPORTED_API',
      );
      expect((error as BrowserApiError).api).toBe('windows.remove');
    }
  });

  it('exposes window events', () => {
    const { windows, onCreated, onRemoved, onFocusChanged } =
      createWindowsFixture();

    expect(windows.onCreated).toBe(onCreated);
    expect(windows.onRemoved).toBe(onRemoved);
    expect(windows.onFocusChanged).toBe(onFocusChanged);
  });

  it('supports get, getLastFocused, constants, and onBoundsChanged', async () => {
    const calls: unknown[][] = [];
    const record =
      (result: unknown) =>
      (...args: unknown[]) => {
        calls.push(args);
        return Promise.resolve(result);
      };
    const onBoundsChanged = createEvent();
    const api = {
      runtime: { id: 'test' },
      windows: {
        get: record(window),
        getLastFocused: record(window),
        create: record(window),
        getCurrent: record(window),
        update: record(window),
        remove: record(undefined),
        getAll: record([window]),
        WINDOW_ID_CURRENT: -2,
        WINDOW_ID_NONE: -1,
        onBoundsChanged,
      },
    };
    const windows = createWindowsApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    await expect(windows.get(3)).resolves.toEqual(window);
    await expect(windows.get(3, { populate: true })).resolves.toEqual(window);
    await expect(windows.getLastFocused()).resolves.toEqual(window);
    await expect(
      windows.getLastFocused({ windowTypes: ['normal'] }),
    ).resolves.toEqual(window);

    expect(calls).toEqual([
      [3],
      [3, { populate: true }],
      [],
      [{ windowTypes: ['normal'] }],
    ]);
    expect(windows.WINDOW_ID_CURRENT).toBe(-2);
    expect(windows.WINDOW_ID_NONE).toBe(-1);
    expect(windows.onBoundsChanged).toBe(onBoundsChanged);
  });

  it('forwards window type filters to window events', () => {
    const listenerArgs: unknown[][] = [];
    const onCreated = {
      addListener: (...args: unknown[]) => {
        listenerArgs.push(args);
      },
      removeListener: () => {},
    };
    const api = {
      runtime: { id: 'test' },
      windows: { onCreated },
    };
    const windows = createWindowsApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    const listener = () => {};
    const filters = { windowTypes: ['normal', 'popup'] };
    windows.onCreated.addListener(listener, filters);
    expect(listenerArgs).toEqual([[listener, filters]]);
  });

  it('returns a safe unavailable event when missing', () => {
    const { windows } = createWindowsFixture();
    const api = {
      windows: {
        getCurrent: createCallbackMethod(window),
        create: createCallbackMethod(window),
        update: createCallbackMethod(window),
        remove: createCallbackMethod(undefined),
        getAll: createCallbackMethod([window]),
      },
    };
    const noEvents = createWindowsApi(
      createChromeAdapter({ api, manifestVersion: 3 }),
    );

    expect(() => noEvents.onRemoved.addListener(() => {})).toThrow(
      BrowserApiError,
    );
    expect(() => windows.onRemoved.addListener(() => {})).not.toThrow();
  });
});
