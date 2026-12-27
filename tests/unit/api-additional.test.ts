import { describe, expect, it } from '@guchho/test';

import { createChromeAdapter } from '../../src/adapters/chrome/index.ts';
import { createFirefoxAdapter } from '../../src/adapters/firefox/index.ts';
import { createAlarmsApi } from '../../src/api/alarms/index.ts';
import { createBookmarksApi } from '../../src/api/bookmarks/index.ts';
import { createCommandsApi } from '../../src/api/commands/index.ts';
import { createContextMenusApi } from '../../src/api/context-menus/index.ts';
import { createCookiesApi } from '../../src/api/cookies/index.ts';
import { createDownloadsApi } from '../../src/api/downloads/index.ts';
import { createI18nApi } from '../../src/api/i18n/index.ts';
import { createManagementApi } from '../../src/api/management/index.ts';
import { createNotificationsApi } from '../../src/api/notifications/index.ts';
import { createOffscreenApi } from '../../src/api/offscreen/index.ts';
import { createScriptingApi } from '../../src/api/scripting/index.ts';
import { createSessionsApi } from '../../src/api/sessions/index.ts';
import { createTabCaptureApi } from '../../src/api/tab-capture/index.ts';
import { createWebNavigationApi } from '../../src/api/web-navigation/index.ts';
import { createWebRequestApi } from '../../src/api/web-request/index.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import {
  createCallbackMethod,
  createEvent,
} from '../helpers/fakes.ts';

function adapterFor(api: unknown) {
  return createChromeAdapter({ api, manifestVersion: 3 });
}

describe('alarms module', () => {
  it('creates, reads, and clears alarms', async () => {
    const calls: unknown[][] = [];
    const alarm = { name: 'reminder', scheduledTime: 1000 };
    const onAlarm = createEvent();
    const api = {
      alarms: {
        create: (...args: unknown[]) => {
          calls.push(args);
        },
        get: createCallbackMethod(alarm, calls),
        getAll: createCallbackMethod([alarm], calls),
        clear: createCallbackMethod(true, calls),
        clearAll: createCallbackMethod(true, calls),
        onAlarm,
      },
    };
    const alarms = createAlarmsApi(adapterFor(api));

    await alarms.create('reminder', { delayInMinutes: 1 });
    await alarms.create({ periodInMinutes: 5 });
    await expect(alarms.get('reminder')).resolves.toEqual(alarm);
    await expect(alarms.getAll()).resolves.toEqual([alarm]);
    await expect(alarms.clear()).resolves.toBe(true);
    await expect(alarms.clearAll()).resolves.toBe(true);

    expect(calls).toEqual([
      ['reminder', { delayInMinutes: 1 }],
      [{ periodInMinutes: 5 }],
      ['reminder'],
      [],
      [],
      [],
    ]);
    expect(alarms.onAlarm).toBe(onAlarm);
  });

  it('forwards persistence fields and alarm names', async () => {
    const calls: unknown[][] = [];
    const api = {
      runtime: { id: 'test' },
      alarms: {
        create: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve();
        },
      },
    };
    const alarms = createAlarmsApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );
    const info = {
      name: 'sync',
      periodInMinutes: 1,
      persistAcrossSessions: false,
    };

    await alarms.create(info);
    expect(calls).toEqual([[info]]);
  });
});

describe('commands module', () => {
  it('lists commands and passes events through', async () => {
    const command = { name: 'run', shortcut: 'Ctrl+Shift+Y' };
    const onCommand = createEvent();
    const api = {
      commands: {
        getAll: createCallbackMethod([command]),
        onCommand,
      },
    };
    const commands = createCommandsApi(adapterFor(api));

    await expect(commands.getAll()).resolves.toEqual([command]);
    expect(commands.onCommand).toBe(onCommand);
  });
});

describe('contextMenus module', () => {
  it('creates menus synchronously and updates them asynchronously', async () => {
    const calls: unknown[][] = [];
    const onClicked = createEvent();
    const api = {
      contextMenus: {
        create: (...args: unknown[]) => {
          calls.push(args);
          return 'menu-1';
        },
        update: createCallbackMethod(undefined, calls),
        remove: createCallbackMethod(undefined, calls),
        removeAll: createCallbackMethod(undefined, calls),
        onClicked,
      },
    };
    const menus = createContextMenusApi(adapterFor(api));

    expect(menus.create({ title: 'Open' })).toBe('menu-1');
    await menus.update('menu-1', { title: 'Updated' });
    await menus.remove('menu-1');
    await menus.removeAll();

    expect(calls).toEqual([
      [{ title: 'Open' }],
      ['menu-1', { title: 'Updated' }],
      ['menu-1'],
      [],
    ]);
    expect(menus.onClicked).toBe(onClicked);
  });

  it('reads the action menu constant', () => {
    const api = {
      runtime: { id: 'test' },
      contextMenus: { ACTION_MENU_TOP_LEVEL_LIMIT: 6 },
    };
    const menus = createContextMenusApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    expect(menus.ACTION_MENU_TOP_LEVEL_LIMIT).toBe(6);
  });
});

describe('notifications module', () => {
  it('creates, updates, clears, and lists notifications', async () => {
    const onClicked = createEvent();
    const onClosed = createEvent();
    const onButtonClicked = createEvent();
    const options = {
      type: 'basic',
      iconUrl: 'icon.png',
      title: 'Title',
      message: 'Message',
    };
    const api = {
      notifications: {
        create: createCallbackMethod('notification-1'),
        update: createCallbackMethod(true),
        clear: createCallbackMethod(true),
        getAll: createCallbackMethod({ 'notification-1': true }),
        onClicked,
        onClosed,
        onButtonClicked,
      },
    };
    const notifications = createNotificationsApi(adapterFor(api));

    await expect(notifications.create(options)).resolves.toBe(
      'notification-1',
    );
    await expect(
      notifications.update('notification-1', options),
    ).resolves.toBe(true);
    await expect(notifications.clear('notification-1')).resolves.toBe(
      true,
    );
    await expect(notifications.getAll()).resolves.toEqual({
      'notification-1': true,
    });
    expect(notifications.onClicked).toBe(onClicked);
    expect(notifications.onClosed).toBe(onClosed);
    expect(notifications.onButtonClicked).toBe(onButtonClicked);
  });

  it('supports permission level, id overload, and permission events', async () => {
    const calls: unknown[][] = [];
    const onPermissionLevelChanged = createEvent();
    const onShowSettings = createEvent();
    const options = {
      type: 'basic',
      iconUrl: 'icon.png',
      title: 'Title',
      message: 'Message',
      isClickable: true,
    };
    const api = {
      notifications: {
        create: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve('notification-2');
        },
        getPermissionLevel: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve('granted');
        },
        onPermissionLevelChanged,
        onShowSettings,
      },
    };
    const notifications = createNotificationsApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    await expect(
      notifications.create('notification-2', options),
    ).resolves.toBe('notification-2');
    await expect(notifications.getPermissionLevel()).resolves.toBe(
      'granted',
    );
    expect(calls).toEqual([
      ['notification-2', options],
      [],
    ]);
    expect(notifications.onPermissionLevelChanged).toBe(
      onPermissionLevelChanged,
    );
    expect(notifications.onShowSettings).toBe(onShowSettings);
  });
});

describe('management module', () => {
  it('supports extension queries, lifecycle methods, and events', async () => {
    const calls: unknown[][] = [];
    const info = { id: 'ext-1', name: 'Example', version: '1.0' };
    const onDisabled = createEvent();
    const onEnabled = createEvent();
    const onInstalled = createEvent();
    const onUninstalled = createEvent();
    const api = {
      management: {
        createAppShortcut: createCallbackMethod(undefined, calls),
        generateAppForLink: createCallbackMethod(info, calls),
        get: createCallbackMethod(info, calls),
        getAll: createCallbackMethod([info], calls),
        getPermissionWarningsById: createCallbackMethod(['warning'], calls),
        getPermissionWarningsByManifest: createCallbackMethod(
          ['warning'],
          calls,
        ),
        getSelf: createCallbackMethod(info, calls),
        installReplacementWebApp: createCallbackMethod(undefined, calls),
        launchApp: createCallbackMethod(undefined, calls),
        setEnabled: createCallbackMethod(undefined, calls),
        setLaunchType: createCallbackMethod(undefined, calls),
        uninstall: createCallbackMethod(undefined, calls),
        uninstallSelf: createCallbackMethod(undefined, calls),
        onDisabled,
        onEnabled,
        onInstalled,
        onUninstalled,
      },
    };
    const management = createManagementApi(adapterFor(api));

    await management.createAppShortcut('ext-1');
    await expect(
      management.generateAppForLink('https://example.com', 'Example'),
    ).resolves.toEqual(info);
    await expect(management.get('ext-1')).resolves.toEqual(info);
    await expect(management.getAll()).resolves.toEqual([info]);
    await expect(
      management.getPermissionWarningsById('ext-1'),
    ).resolves.toEqual(['warning']);
    await expect(
      management.getPermissionWarningsByManifest('{"name":"Example"}'),
    ).resolves.toEqual(['warning']);
    await expect(management.getSelf()).resolves.toEqual(info);
    await management.installReplacementWebApp();
    await management.launchApp('ext-1');
    await management.setEnabled('ext-1', false);
    await management.setLaunchType('ext-1', 'OPEN_AS_WINDOW');
    await management.uninstall('ext-1');
    await management.uninstallSelf({ showConfirmDialog: false });

    expect(calls).toEqual([
      ['ext-1'],
      ['https://example.com', 'Example'],
      ['ext-1'],
      [],
      ['ext-1'],
      ['{"name":"Example"}'],
      [],
      [],
      ['ext-1'],
      ['ext-1', false],
      ['ext-1', 'OPEN_AS_WINDOW'],
      ['ext-1'],
      [{ showConfirmDialog: false }],
    ]);
    expect(management.onDisabled).toBe(onDisabled);
    expect(management.onEnabled).toBe(onEnabled);
    expect(management.onInstalled).toBe(onInstalled);
    expect(management.onUninstalled).toBe(onUninstalled);
  });
});

describe('bookmarks module', () => {
  it('supports bookmark CRUD and events', async () => {
    const node = { id: '1', title: 'Example', url: 'https://example.com' };
    const onCreated = createEvent();
    const onRemoved = createEvent();
    const onChanged = createEvent();
    const onMoved = createEvent();
    const api = {
      bookmarks: {
        getTree: createCallbackMethod([node]),
        search: createCallbackMethod([node]),
        get: createCallbackMethod([node]),
        create: createCallbackMethod(node),
        update: createCallbackMethod(node),
        remove: createCallbackMethod(undefined),
        removeTree: createCallbackMethod(undefined),
        onCreated,
        onRemoved,
        onChanged,
        onMoved,
      },
    };
    const bookmarks = createBookmarksApi(adapterFor(api));

    await expect(bookmarks.getTree()).resolves.toEqual([node]);
    await expect(bookmarks.search('example')).resolves.toEqual([node]);
    await expect(bookmarks.get('1')).resolves.toEqual([node]);
    await expect(
      bookmarks.create({ title: 'Example', url: 'https://example.com' }),
    ).resolves.toEqual(node);
    await expect(
      bookmarks.update('1', { title: 'Renamed' }),
    ).resolves.toEqual(node);
    await bookmarks.remove('1');
    await bookmarks.removeTree('1');

    expect(bookmarks.onCreated).toBe(onCreated);
    expect(bookmarks.onRemoved).toBe(onRemoved);
    expect(bookmarks.onChanged).toBe(onChanged);
    expect(bookmarks.onMoved).toBe(onMoved);
  });

  it('supports subtrees, recents, move, constants, and import/reorder events', async () => {
    const calls: unknown[][] = [];
    const node = { id: '1', title: 'Example', folderType: 'bookmarks-bar' };
    const onChildrenReordered = createEvent();
    const onImportBegan = createEvent();
    const onImportEnded = createEvent();
    const api = {
      bookmarks: {
        getChildren: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve([node]);
        },
        getRecent: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve([node]);
        },
        getSubTree: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve([node]);
        },
        move: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve(node);
        },
        onChildrenReordered,
        onImportBegan,
        onImportEnded,
        MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE: 100,
        MAX_WRITE_OPERATIONS_PER_HOUR: 1800,
        ROOT_NODE_ID: '0',
      },
    };
    const bookmarks = createBookmarksApi(
      createFirefoxAdapter({
        api,
        manifestVersion: 3,
      }),
    );

    await expect(bookmarks.getChildren('0')).resolves.toEqual([node]);
    await expect(bookmarks.getRecent(5)).resolves.toEqual([node]);
    await expect(bookmarks.getSubTree('1')).resolves.toEqual([node]);
    await expect(
      bookmarks.move('1', { parentId: '2', index: 0 }),
    ).resolves.toEqual(node);
    expect(calls).toEqual([
      ['0'],
      [5],
      ['1'],
      ['1', { parentId: '2', index: 0 }],
    ]);
    expect(bookmarks.MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE).toBe(100);
    expect(bookmarks.MAX_WRITE_OPERATIONS_PER_HOUR).toBe(1800);
    expect(bookmarks.ROOT_NODE_ID).toBe('0');
    expect(bookmarks.onChildrenReordered).toBe(onChildrenReordered);
    expect(bookmarks.onImportBegan).toBe(onImportBegan);
    expect(bookmarks.onImportEnded).toBe(onImportEnded);
  });
});

describe('cookies module', () => {
  it('gets, lists, sets, and removes cookies', async () => {
    const cookie = {
      name: 'session',
      value: 'abc',
      domain: 'example.com',
      hostOnly: true,
      path: '/',
      secure: true,
      httpOnly: true,
      session: true,
      sameSite: 'lax',
    };
    const onChanged = createEvent();
    const api = {
      cookies: {
        get: createCallbackMethod(cookie),
        getAll: createCallbackMethod([cookie]),
        set: createCallbackMethod(cookie),
        remove: createCallbackMethod(cookie),
        onChanged,
      },
    };
    const cookies = createCookiesApi(adapterFor(api));

    await expect(
      cookies.get({ url: 'https://example.com', name: 'session' }),
    ).resolves.toEqual(cookie);
    await expect(
      cookies.getAll({ domain: 'example.com' }),
    ).resolves.toEqual([cookie]);
    await expect(
      cookies.set({
        url: 'https://example.com',
        name: 'session',
        value: 'abc',
      }),
    ).resolves.toEqual(cookie);
    await expect(
      cookies.remove({ url: 'https://example.com', name: 'session' }),
    ).resolves.toEqual(cookie);
    expect(cookies.onChanged).toBe(onChanged);
  });

  it('lists cookie stores and forwards partition keys', async () => {
    const calls: unknown[][] = [];
    const store = { id: '0', tabIds: [1, 2], incognito: false };
    const partitionKey = { topLevelSite: 'https://example.com' };
    const frameDetails = { frameId: 0, tabId: 1 };
    const api = {
      cookies: {
        getAllCookieStores: createCallbackMethod([store], calls),
        getPartitionKey: createCallbackMethod(partitionKey, calls),
        getAll: createCallbackMethod([], calls),
      },
    };
    const cookies = createCookiesApi(adapterFor(api));

    await expect(cookies.getAllCookieStores()).resolves.toEqual([store]);
    await expect(cookies.getPartitionKey(frameDetails)).resolves.toEqual(
      partitionKey,
    );
    await expect(cookies.getAll({ partitionKey })).resolves.toEqual([]);
    expect(calls).toEqual([[], [frameDetails], [{ partitionKey }]]);
  });
});

describe('downloads module', () => {
  it('downloads, cancels, searches, and reports changes', async () => {
    const item = {
      id: 1,
      url: 'https://example.com/file.zip',
      filename: 'file.zip',
      state: 'complete',
    };
    const onChanged = createEvent();
    const api = {
      downloads: {
        download: createCallbackMethod(1),
        cancel: createCallbackMethod(undefined),
        search: createCallbackMethod([item]),
        onChanged,
      },
    };
    const downloads = createDownloadsApi(adapterFor(api));

    await expect(
      downloads.download({ url: 'https://example.com/file.zip' }),
    ).resolves.toBe(1);
    await downloads.cancel(1);
    await expect(downloads.search()).resolves.toEqual([item]);
    await expect(
      downloads.search({ state: 'complete' }),
    ).resolves.toEqual([item]);
    expect(downloads.onChanged).toBe(onChanged);
  });

  it('supports lifecycle methods, UI options, and additional events', async () => {
    const calls: unknown[][] = [];
    const onCreated = createEvent();
    const onDeterminingFilename = createEvent();
    const onErased = createEvent();
    const api = {
      downloads: {
        acceptDanger: createCallbackMethod(undefined, calls),
        erase: createCallbackMethod([1], calls),
        getFileIcon: createCallbackMethod('icon.png', calls),
        open: (...args: unknown[]) => {
          calls.push(args);
        },
        pause: createCallbackMethod(undefined, calls),
        removeFile: createCallbackMethod(undefined, calls),
        resume: createCallbackMethod(undefined, calls),
        setShelfEnabled: (...args: unknown[]) => {
          calls.push(args);
        },
        setUiOptions: createCallbackMethod(undefined, calls),
        show: (...args: unknown[]) => {
          calls.push(args);
        },
        showDefaultFolder: (...args: unknown[]) => {
          calls.push(args);
        },
        onCreated,
        onDeterminingFilename,
        onErased,
      },
    };
    const downloads = createDownloadsApi(adapterFor(api));

    await downloads.acceptDanger(1);
    await expect(downloads.erase({ since: 1000 })).resolves.toEqual([1]);
    await expect(downloads.getFileIcon(1, { size: 32 })).resolves.toBe(
      'icon.png',
    );
    downloads.open(1);
    await downloads.pause(1);
    await downloads.removeFile(1);
    await downloads.resume(1);
    downloads.setShelfEnabled(false);
    await downloads.setUiOptions({ enabled: false });
    downloads.show(1);
    downloads.showDefaultFolder();

    expect(calls).toEqual([
      [1],
      [{ since: 1000 }],
      [1, { size: 32 }],
      [1],
      [1],
      [1],
      [1],
      [false],
      [{ enabled: false }],
      [1],
      [],
    ]);
    expect(downloads.onCreated).toBe(onCreated);
    expect(downloads.onDeterminingFilename).toBe(onDeterminingFilename);
    expect(downloads.onErased).toBe(onErased);
  });
});

describe('scripting module', () => {
  it('executes and injects CSS without emulation', async () => {
    const calls: unknown[][] = [];
    const api = {
      scripting: {
        executeScript: createCallbackMethod([{ frameId: 0, result: 42 }], calls),
        insertCSS: createCallbackMethod(undefined, calls),
        removeCSS: createCallbackMethod(undefined, calls),
      },
    };
    const scripting = createScriptingApi(adapterFor(api));
    const injection = { target: { tabId: 1 }, files: ['content.js'] };

    await expect(
      scripting.executeScript(injection),
    ).resolves.toEqual([{ frameId: 0, result: 42 }]);
    await scripting.insertCSS({ target: { tabId: 1 }, css: 'body{}' });
    await scripting.removeCSS({ target: { tabId: 1 }, css: 'body{}' });

    expect(calls).toEqual([
      [injection],
      [{ target: { tabId: 1 }, css: 'body{}' }],
      [{ target: { tabId: 1 }, css: 'body{}' }],
    ]);
  });

  it('manages dynamic content scripts', async () => {
    const calls: unknown[][] = [];
    const scripts = [{ id: 'dynamic', matches: ['https://example.com/*'] }];
    const api = {
      scripting: {
        getRegisteredContentScripts: createCallbackMethod(scripts, calls),
        registerContentScripts: createCallbackMethod(undefined, calls),
        unregisterContentScripts: createCallbackMethod(undefined, calls),
        updateContentScripts: createCallbackMethod(undefined, calls),
      },
    };
    const scripting = createScriptingApi(adapterFor(api));

    await expect(scripting.getRegisteredContentScripts()).resolves.toEqual(
      scripts,
    );
    await expect(
      scripting.getRegisteredContentScripts({ ids: ['dynamic'] }),
    ).resolves.toEqual(scripts);
    await scripting.registerContentScripts(scripts);
    await scripting.updateContentScripts(scripts);
    await scripting.unregisterContentScripts();
    await scripting.unregisterContentScripts({ ids: ['dynamic'] });

    expect(calls).toEqual([
      [],
      [{ ids: ['dynamic'] }],
      [scripts],
      [scripts],
      [],
      [{ ids: ['dynamic'] }],
    ]);
  });

  it('throws for MV2 environments without scripting', async () => {
    const scripting = createScriptingApi(
      adapterFor({ tabs: { executeScript: createCallbackMethod([]) } }),
    );

    try {
      await scripting.executeScript({ target: { tabId: 1 } });
      throw new Error('expected rejection');
    } catch (error) {
      expect((error as BrowserApiError).code).toBe(
        'BROWSER_UNSUPPORTED_API',
      );
      expect((error as BrowserApiError).api).toBe(
        'scripting.executeScript',
      );
    }
  });
});

describe('sessions module', () => {
  it('reads and restores sessions', async () => {
    const session = { lastModified: 1000, tab: { url: 'https://a.test' } };
    const onChanged = createEvent();
    const api = {
      sessions: {
        getRecentlyClosed: createCallbackMethod([session]),
        restore: createCallbackMethod(session),
        onChanged,
      },
    };
    const sessions = createSessionsApi(adapterFor(api));

    await expect(sessions.getRecentlyClosed()).resolves.toEqual([
      session,
    ]);
    await expect(
      sessions.getRecentlyClosed({ maxResults: 5 }),
    ).resolves.toEqual([session]);
    await expect(sessions.restore()).resolves.toEqual(session);
    await expect(sessions.restore('session-1')).resolves.toEqual(session);
    expect(sessions.onChanged).toBe(onChanged);
  });

  it('reads synced devices and session limits', async () => {
    const calls: unknown[][] = [];
    const devices = [
      { deviceName: 'Laptop', sessions: [{ lastModified: 1000 }] },
    ];
    const api = {
      runtime: { id: 'test' },
      sessions: {
        MAX_SESSION_RESULTS: 25,
        getDevices: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve(devices);
        },
      },
    };
    const sessions = createSessionsApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    await expect(sessions.getDevices({ maxResults: 5 })).resolves.toEqual(
      devices,
    );
    expect(calls).toEqual([[{ maxResults: 5 }]]);
    expect(sessions.MAX_SESSION_RESULTS).toBe(25);
  });
});

describe('webNavigation module', () => {
  it('passes navigation events through unchanged', () => {
    const onBeforeNavigate = createEvent();
    const onCompleted = createEvent();
    const api = {
      webNavigation: {
        onBeforeNavigate,
        onCommitted: createEvent(),
        onDOMContentLoaded: createEvent(),
        onCompleted,
        onErrorOccurred: createEvent(),
        onCreatedNavigationTarget: createEvent(),
        onReferenceFragmentUpdated: createEvent(),
        onHistoryStateUpdated: createEvent(),
      },
    };
    const navigation = createWebNavigationApi(adapterFor(api));

    expect(navigation.onBeforeNavigate).toBe(onBeforeNavigate);
    expect(navigation.onCompleted).toBe(onCompleted);
  });

  it('reads frames, replaced tabs, and forwards url filters', async () => {
    const calls: unknown[][] = [];
    const frames = [{ frameId: 0, parentFrameId: -1, url: 'https://a.test' }];
    const frame = { url: 'https://a.test', error: '' };
    const onTabReplaced = createEvent();
    const listenerArgs: unknown[][] = [];
    const onCommitted = {
      addListener: (...args: unknown[]) => {
        listenerArgs.push(args);
      },
      removeListener: () => {},
    };
    const api = {
      runtime: { id: 'test' },
      webNavigation: {
        getAllFrames: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve(frames);
        },
        getFrame: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve(frame);
        },
        onCommitted,
        onTabReplaced,
      },
    };
    const navigation = createWebNavigationApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    await expect(navigation.getAllFrames({ tabId: 7 })).resolves.toEqual(
      frames,
    );
    const details = { tabId: 7, frameId: 0 };
    await expect(navigation.getFrame(details)).resolves.toEqual(frame);
    expect(calls).toEqual([[{ tabId: 7 }], [details]]);
    expect(navigation.onTabReplaced).toBe(onTabReplaced);

    const filter = { url: [{ urlMatches: 'https://*.test/*' }] };
    const listener = () => {};
    navigation.onCommitted.addListener(listener, filter);
    expect(listenerArgs).toEqual([[listener, filter]]);
  });

  it('throws for missing navigation events', () => {
    const navigation = createWebNavigationApi(adapterFor({}));

    expect(() => navigation.onCompleted.addListener(() => {})).toThrow(
      /not available/,
    );
  });
});

describe('webRequest module', () => {
  it('passes request events through unchanged', () => {
    const onBeforeRequest = createEvent();
    const onCompleted = createEvent();
    const api = {
      webRequest: {
        onBeforeRequest,
        onBeforeSendHeaders: createEvent(),
        onSendHeaders: createEvent(),
        onHeadersReceived: createEvent(),
        onResponseStarted: createEvent(),
        onCompleted,
        onErrorOccurred: createEvent(),
      },
    };
    const webRequest = createWebRequestApi(adapterFor(api));

    expect(webRequest.onBeforeRequest).toBe(onBeforeRequest);
    expect(webRequest.onCompleted).toBe(onCompleted);
  });

  it('reads constants, flushes caches, and forwards filters and extra info', async () => {
    const calls: unknown[][] = [];
    const listenerArgs: unknown[][] = [];
    const onBeforeRedirect = createEvent();
    const onAuthRequired = createEvent();
    const onActionIgnored = createEvent();
    const onBeforeRequest = {
      addListener: (...args: unknown[]) => {
        listenerArgs.push(args);
      },
      removeListener: () => {},
    };
    const api = {
      runtime: { id: 'test' },
      webRequest: {
        handlerBehaviorChanged: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve();
        },
        MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES: 20,
        onBeforeRequest,
        onBeforeRedirect,
        onAuthRequired,
        onActionIgnored,
      },
    };
    const webRequest = createWebRequestApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    await expect(webRequest.handlerBehaviorChanged()).resolves.toBeUndefined();
    expect(calls).toEqual([[]]);
    expect(webRequest.MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES).toBe(
      20,
    );
    expect(webRequest.onBeforeRedirect).toBe(onBeforeRedirect);
    expect(webRequest.onAuthRequired).toBe(onAuthRequired);
    expect(webRequest.onActionIgnored).toBe(onActionIgnored);

    const listener = () => ({ cancel: true });
    const filter = { urls: ['https://*.test/*'] };
    webRequest.onBeforeRequest.addListener(listener, filter, [
      'blocking',
      'requestBody',
    ]);
    expect(listenerArgs).toEqual([[listener, filter, ['blocking', 'requestBody']]]);
  });
});

describe('tabCapture module', () => {
  it('captures tabs, reads captured tabs, and forwards stream ids and status events', async () => {
    const calls: unknown[][] = [];
    const stream = { id: 'stream' };
    const captured = [
      { tabId: 3, status: 'active', fullscreen: false },
    ];
    const onStatusChanged = createEvent();
    const api = {
      runtime: { id: 'test' },
      tabCapture: {
        capture: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve(stream);
        },
        getCapturedTabs: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve(captured);
        },
        getMediaStreamId: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve('stream-id');
        },
        onStatusChanged,
      },
    };
    const tabCapture = createTabCaptureApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    const options = { video: true };
    await expect(tabCapture.capture(options)).resolves.toBe(stream);
    await expect(tabCapture.getCapturedTabs()).resolves.toEqual(captured);
    await expect(tabCapture.getMediaStreamId({ targetTabId: 3 })).resolves.toBe(
      'stream-id',
    );
    expect(calls).toEqual([
      [options],
      [],
      [{ targetTabId: 3 }],
    ]);
    expect(tabCapture.onStatusChanged).toBe(onStatusChanged);
  });
});

describe('i18n module', () => {
  it('reads messages and detects languages', async () => {
    const calls: unknown[][] = [];
    const api = {
      i18n: {
        getMessage: (...args: unknown[]) => {
          calls.push(args);
          const [name, substitutions] = args;
          return substitutions === undefined
            ? `message:${String(name)}`
            : `message:${String(name)}:${String(substitutions)}`;
        },
        getUILanguage: () => 'en-US',
        getAcceptLanguages: createCallbackMethod(['en-US', 'fr'], calls),
        detectLanguage: createCallbackMethod({
          isReliable: true,
          languages: [{ language: 'en', percentage: 100 }],
        }),
      },
    };
    const i18n = createI18nApi(adapterFor(api));

    expect(i18n.getMessage('greeting')).toBe('message:greeting');
    expect(i18n.getMessage('greeting', 'Ada')).toBe(
      'message:greeting:Ada',
    );
    const options = { escapeLt: true };
    expect(i18n.getMessage('greeting', undefined, options)).toBe(
      'message:greeting',
    );
    expect(calls.slice(0, 3)).toEqual([
      ['greeting'],
      ['greeting', 'Ada'],
      ['greeting', undefined, options],
    ]);
    expect(i18n.getUILanguage()).toBe('en-US');
    await expect(i18n.getAcceptLanguages()).resolves.toEqual(['en-US', 'fr']);
    await expect(i18n.detectLanguage('hello')).resolves.toEqual({
      isReliable: true,
      languages: [{ language: 'en', percentage: 100 }],
    });
  });
});

describe('offscreen module', () => {
  it('creates, closes, and checks offscreen documents', async () => {
    const calls: unknown[][] = [];
    const api = {
      runtime: { id: 'test' },
      offscreen: {
        createDocument: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve();
        },
        closeDocument: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve();
        },
        hasDocument: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve(true);
        },
      },
    };
    const offscreen = createOffscreenApi(
      createFirefoxAdapter({ api, manifestVersion: 3 }),
    );

    const details = {
      url: 'offscreen.html',
      reasons: [offscreen.Reason.TESTING],
      justification: 'test',
    };
    await expect(offscreen.createDocument(details)).resolves.toBeUndefined();
    await expect(offscreen.closeDocument()).resolves.toBeUndefined();
    await expect(offscreen.hasDocument()).resolves.toBe(true);
    expect(calls).toEqual([[details], [], []]);
  });
});
