import { describe, expect, it } from '@guchho/test';

import { createChromeAdapter } from '../../src/adapters/chrome/index.ts';
import { createFirefoxAdapter } from '../../src/adapters/firefox/index.ts';
import { createBrowsingDataApi } from '../../src/api/browsing-data/index.ts';
import { createDeclarativeNetRequestApi } from '../../src/api/declarative-net-request/index.ts';
import { createDnsApi } from '../../src/api/dns/index.ts';
import { createDomApi } from '../../src/api/dom/index.ts';
import { createExtensionApi } from '../../src/api/extension/index.ts';
import { createHistoryApi } from '../../src/api/history/index.ts';
import { createIdleApi } from '../../src/api/idle/index.ts';
import { createIdentityApi } from '../../src/api/identity/index.ts';
import { createOmniboxApi } from '../../src/api/omnibox/index.ts';
import { createPrivacyApi } from '../../src/api/privacy/index.ts';
import { createProxyApi } from '../../src/api/proxy/index.ts';
import { createPublicSuffixApi } from '../../src/api/public-suffix/index.ts';
import { createSearchApi } from '../../src/api/search/index.ts';
import { createSidePanelApi } from '../../src/api/side-panel/index.ts';
import { createTabGroupsApi } from '../../src/api/tab-groups/index.ts';
import { createTopSitesApi } from '../../src/api/top-sites/index.ts';
import { createUserScriptsApi } from '../../src/api/user-scripts/index.ts';
import type {
  DeclarativeNetRequestRule,
  RegisteredUserScript,
} from '../../src/index.ts';
import { createCallbackMethod } from '../helpers/fakes.ts';
import { createEvent } from '../helpers/fakes.ts';

function chromeAdapterFor(api: unknown) {
  return createChromeAdapter({ api, manifestVersion: 3 });
}

function firefoxAdapterFor(api: unknown) {
  return createFirefoxAdapter({ api, manifestVersion: 3 });
}

describe('idle module', () => {
  it('queries state, auto-lock delay, detection interval, and events', async () => {
    const calls: unknown[][] = [];
    const onStateChanged = createEvent<[state: string]>();
    const api = {
      idle: {
        getAutoLockDelay: createCallbackMethod(60, calls),
        queryState: createCallbackMethod('idle', calls),
        setDetectionInterval: (...args: unknown[]) => {
          calls.push(args);
        },
        onStateChanged,
      },
    };
    const idle = createIdleApi(chromeAdapterFor(api));

    await expect(idle.getAutoLockDelay()).resolves.toBe(60);
    await expect(idle.queryState(30)).resolves.toBe('idle');
    idle.setDetectionInterval(30);
    expect(calls).toEqual([[], [30], [30]]);
    expect(idle.onStateChanged).toBe(onStateChanged);
  });
});

describe('topSites module', () => {
  it('gets most-visited URLs', async () => {
    const urls = [{ title: 'Example', url: 'https://example.com/' }];
    const calls: unknown[][] = [];
    const api = {
      topSites: {
        get: createCallbackMethod(urls, calls),
      },
    };
    const topSites = createTopSitesApi(chromeAdapterFor(api));

    await expect(topSites.get()).resolves.toEqual(urls);
    expect(calls).toEqual([[]]);
  });
});

describe('search module', () => {
  it('queries search providers via Chrome and Firefox', async () => {
    const calls: unknown[][] = [];
    const api = {
      search: {
        query: (...args: unknown[]) => {
          const callback = args[args.length - 1];
          if (typeof callback === 'function') {
            calls.push(args.slice(0, -1));
            callback();
            return;
          }
          calls.push(args);
          return Promise.resolve();
        },
      },
    };
    const details = { text: 'hello', disposition: 'NEW_TAB' as const };

    await expect(
      createSearchApi(chromeAdapterFor(api)).query(details),
    ).resolves.toBeUndefined();
    await expect(
      createSearchApi(firefoxAdapterFor(api)).query(details),
    ).resolves.toBeUndefined();
    expect(calls).toEqual([[details], [details]]);
  });
});

describe('omnibox module', () => {
  it('sets the default suggestion and exposes events', async () => {
    const calls: unknown[][] = [];
    const onDeleteSuggestion = createEvent<[text: string]>();
    const onInputCancelled = createEvent<[]>();
    const onInputChanged = createEvent();
    const onInputEntered = createEvent();
    const onInputStarted = createEvent<[]>();
    const api = {
      omnibox: {
        setDefaultSuggestion: (...args: unknown[]) => {
          const callback = args[args.length - 1];
          if (typeof callback === 'function') {
            calls.push(args.slice(0, -1));
            callback();
            return;
          }
          calls.push(args);
          return Promise.resolve();
        },
        onDeleteSuggestion,
        onInputCancelled,
        onInputChanged,
        onInputEntered,
        onInputStarted,
      },
    };
    const omnibox = createOmniboxApi(chromeAdapterFor(api));
    const suggestion = { description: 'Search docs' };

    await expect(
      omnibox.setDefaultSuggestion(suggestion),
    ).resolves.toBeUndefined();
    expect(calls).toEqual([[suggestion]]);
    expect(omnibox.onDeleteSuggestion).toBe(onDeleteSuggestion);
    expect(omnibox.onInputCancelled).toBe(onInputCancelled);
    expect(omnibox.onInputChanged).toBe(onInputChanged);
    expect(omnibox.onInputEntered).toBe(onInputEntered);
    expect(omnibox.onInputStarted).toBe(onInputStarted);
  });
});

describe('history module', () => {
  it('manages history entries and exposes events', async () => {
    const calls: unknown[][] = [];
    const entries = [{ id: '1', url: 'https://example.com/' }];
    const visits = [{ id: '1', visitId: '2', referringVisitId: '0', transition: 'link' }];
    const onVisited = createEvent();
    const onVisitRemoved = createEvent();
    const api = {
      history: {
        addUrl: createCallbackMethod(undefined, calls),
        deleteAll: createCallbackMethod(undefined, calls),
        deleteRange: createCallbackMethod(undefined, calls),
        deleteUrl: createCallbackMethod(undefined, calls),
        getVisits: createCallbackMethod(visits, calls),
        search: createCallbackMethod(entries, calls),
        onVisited,
        onVisitRemoved,
      },
    };
    const history = createHistoryApi(chromeAdapterFor(api));
    const urlDetails = { url: 'https://example.com/' };
    const range = { startTime: 0, endTime: 100 };

    await expect(history.addUrl(urlDetails)).resolves.toBeUndefined();
    await expect(history.deleteAll()).resolves.toBeUndefined();
    await expect(history.deleteRange(range)).resolves.toBeUndefined();
    await expect(history.deleteUrl(urlDetails)).resolves.toBeUndefined();
    await expect(history.getVisits(urlDetails)).resolves.toEqual(visits);
    await expect(
      history.search({ text: 'example', maxResults: 10 }),
    ).resolves.toEqual(entries);
    expect(calls).toEqual([
      [urlDetails],
      [],
      [range],
      [urlDetails],
      [urlDetails],
      [{ text: 'example', maxResults: 10 }],
    ]);
    expect(history.onVisited).toBe(onVisited);
    expect(history.onVisitRemoved).toBe(onVisitRemoved);
  });
});

describe('browsingData module', () => {
  it('removes data types, individual stores, and reads settings', async () => {
    const calls: unknown[][] = [];
    const settings = {
      options: {} as Record<string, unknown>,
      dataToRemove: { cookies: true } as Record<string, unknown>,
    };
    const removalMethods = [
      'removeAppcache',
      'removeCache',
      'removeCacheStorage',
      'removeCookies',
      'removeDownloads',
      'removeFileSystems',
      'removeFormData',
      'removeHistory',
      'removeIndexedDB',
      'removeLocalStorage',
      'removePasswords',
      'removePluginData',
      'removeServiceWorkers',
      'removeWebSQL',
    ] as const;
    const api = {
      browsingData: {
        remove: createCallbackMethod(undefined, calls),
        settings: createCallbackMethod(settings, calls),
        ...Object.fromEntries(
          removalMethods.map((method) => [method, createCallbackMethod(undefined, calls)]),
        ),
      },
    };
    const browsingData = createBrowsingDataApi(chromeAdapterFor(api));
    const options = { since: 0 };
    const dataToRemove = { cookies: true };

    await expect(browsingData.remove(options, dataToRemove)).resolves.toBeUndefined();
    for (const method of removalMethods) {
      await expect(browsingData[method](options)).resolves.toBeUndefined();
    }
    await expect(browsingData.settings()).resolves.toEqual(settings);
    expect(calls).toEqual([
      [options, dataToRemove],
      ...removalMethods.map(() => [options]),
      [],
    ]);
  });
});

describe('identity module', () => {
  it('gets tokens and profile info and exposes sign-in events', async () => {
    const calls: unknown[][] = [];
    const onSignInChanged = createEvent<[
      account: Record<string, unknown>,
      signedIn: boolean,
    ]>();
    const api = {
      identity: {
        clearAllCachedAuthTokens: createCallbackMethod(undefined, calls),
        getAccounts: createCallbackMethod([{ id: '1' }], calls),
        getAuthToken: (...args: unknown[]) => {
          const callback = args[args.length - 1];
          if (typeof callback === 'function') {
            calls.push(args.slice(0, -1));
            callback('token-1', ['profile']);
            return;
          }
          calls.push(args);
          return Promise.resolve({ token: 'token-1', grantedScopes: ['profile'] });
        },
        getProfileUserInfo: createCallbackMethod(
          { email: 'a@example.com', id: '1' },
          calls,
        ),
        getRedirectURL: (...args: unknown[]) => {
          calls.push(args);
          return 'https://app.chromiumapp.org/callback';
        },
        launchWebAuthFlow: createCallbackMethod(
          'https://app.chromiumapp.org/callback?code=1',
          calls,
        ),
        removeCachedAuthToken: createCallbackMethod(undefined, calls),
        onSignInChanged,
      },
    };
    const identity = createIdentityApi(chromeAdapterFor(api));

    await expect(identity.clearAllCachedAuthTokens()).resolves.toBeUndefined();
    await expect(identity.getAccounts()).resolves.toEqual([{ id: '1' }]);
    await expect(identity.getAuthToken({ interactive: true })).resolves.toEqual({
      token: 'token-1',
      grantedScopes: ['profile'],
    });
    await expect(identity.getProfileUserInfo()).resolves.toEqual({
      email: 'a@example.com',
      id: '1',
    });
    expect(identity.getRedirectURL('callback')).toBe(
      'https://app.chromiumapp.org/callback',
    );
    await expect(
      identity.launchWebAuthFlow({ url: 'https://provider.example/' }),
    ).resolves.toBe('https://app.chromiumapp.org/callback?code=1');
    await expect(
      identity.removeCachedAuthToken({ token: 'token-1' }),
    ).resolves.toBeUndefined();
    expect(calls).toEqual([
      [],
      [],
      [{ interactive: true }],
      [undefined],
      ['callback'],
      [{ url: 'https://provider.example/' }],
      [{ token: 'token-1' }],
    ]);
    expect(identity.onSignInChanged).toBe(onSignInChanged);
  });

  it('resolves native promise getAuthToken on Firefox', async () => {
    const result = { token: 'token-2', grantedScopes: ['openid'] };
    const api = {
      identity: {
        getAuthToken: () => Promise.resolve(result),
      },
    };
    const identity = createIdentityApi(firefoxAdapterFor(api));

    await expect(identity.getAuthToken()).resolves.toEqual(result);
  });
});

describe('sidePanel module', () => {
  it('configures, opens, closes, and reports panel events', async () => {
    const calls: unknown[][] = [];
    const onClosed = createEvent();
    const onOpened = createEvent();
    const api = {
      sidePanel: {
        close: createCallbackMethod(undefined, calls),
        getLayout: createCallbackMethod({ side: 'right' }, calls),
        getOptions: createCallbackMethod({ path: 'panel.html' }, calls),
        getPanelBehavior: createCallbackMethod(
          { openPanelOnActionClick: true },
          calls,
        ),
        open: createCallbackMethod(undefined, calls),
        setOptions: createCallbackMethod(undefined, calls),
        setPanelBehavior: createCallbackMethod(undefined, calls),
        onClosed,
        onOpened,
      },
    };
    const sidePanel = createSidePanelApi(chromeAdapterFor(api));
    const options = { tabId: 1 };

    await expect(sidePanel.close(options)).resolves.toBeUndefined();
    await expect(sidePanel.getLayout()).resolves.toEqual({ side: 'right' });
    await expect(sidePanel.getOptions(options)).resolves.toEqual({
      path: 'panel.html',
    });
    await expect(sidePanel.getPanelBehavior()).resolves.toEqual({
      openPanelOnActionClick: true,
    });
    await expect(sidePanel.open(options)).resolves.toBeUndefined();
    await expect(
      sidePanel.setOptions({ path: 'panel.html' }),
    ).resolves.toBeUndefined();
    await expect(
      sidePanel.setPanelBehavior({ openPanelOnActionClick: true }),
    ).resolves.toBeUndefined();
    expect(calls).toEqual([
      [options],
      [],
      [options],
      [],
      [options],
      [{ path: 'panel.html' }],
      [{ openPanelOnActionClick: true }],
    ]);
    expect(sidePanel.onClosed).toBe(onClosed);
    expect(sidePanel.onOpened).toBe(onOpened);
  });
});

describe('tabGroups module', () => {
  it('gets, queries, moves, updates, and exposes group events', async () => {
    const calls: unknown[][] = [];
    const group = { id: 7, windowId: 1, collapsed: false, color: 'blue' };
    const onCreated = createEvent();
    const onMoved = createEvent();
    const onRemoved = createEvent();
    const onUpdated = createEvent();
    const api = {
      tabGroups: {
        TAB_GROUP_ID_NONE: -1,
        get: createCallbackMethod(group, calls),
        move: createCallbackMethod(undefined, calls),
        query: createCallbackMethod([group], calls),
        update: createCallbackMethod(group, calls),
        onCreated,
        onMoved,
        onRemoved,
        onUpdated,
      },
    };
    const tabGroups = createTabGroupsApi(chromeAdapterFor(api));
    const moveProperties = { index: 2, windowId: 1 };

    expect(tabGroups.TAB_GROUP_ID_NONE).toBe(-1);
    await expect(tabGroups.get(7)).resolves.toEqual(group);
    await expect(tabGroups.move(7, moveProperties)).resolves.toBeUndefined();
    await expect(tabGroups.query({ color: 'blue' })).resolves.toEqual([group]);
    await expect(tabGroups.update(7, { collapsed: true })).resolves.toEqual(
      group,
    );
    expect(calls).toEqual([
      [7],
      [7, moveProperties],
      [{ color: 'blue' }],
      [7, { collapsed: true }],
    ]);
    expect(tabGroups.onCreated).toBe(onCreated);
    expect(tabGroups.onMoved).toBe(onMoved);
    expect(tabGroups.onRemoved).toBe(onRemoved);
    expect(tabGroups.onUpdated).toBe(onUpdated);
  });

  it('resolves native promises on Firefox', async () => {
    const group = { id: 3, windowId: 1, collapsed: true, color: 'grey' };
    const api = {
      tabGroups: {
        TAB_GROUP_ID_NONE: -1,
        query: () => Promise.resolve([group]),
      },
    };
    const tabGroups = createTabGroupsApi(firefoxAdapterFor(api));

    await expect(tabGroups.query({})).resolves.toEqual([group]);
  });
});

describe('declarativeNetRequest module', () => {
  it('reads constants, manages rules and rulesets, and exposes debug events', async () => {
    const calls: unknown[][] = [];
    const rule: DeclarativeNetRequestRule = {
      id: 1,
      action: { type: 'block' },
      condition: {},
    };
    const onRuleMatchedDebug = createEvent();
    const api = {
      declarativeNetRequest: {
        DYNAMIC_RULESET_ID: '_dynamic',
        SESSION_RULESET_ID: '_session',
        MAX_NUMBER_OF_DYNAMIC_RULES: 30000,
        getAvailableStaticRuleCount: createCallbackMethod(25000, calls),
        getDisabledRuleIds: createCallbackMethod([2], calls),
        getDynamicRules: createCallbackMethod([rule], calls),
        getEnabledRulesets: createCallbackMethod(['ruleset_1'], calls),
        getMatchedRules: createCallbackMethod({ rulesMatchedInfo: [] }, calls),
        getSessionRules: createCallbackMethod([], calls),
        isRegexSupported: createCallbackMethod({ isSupported: true }, calls),
        setExtensionActionOptions: createCallbackMethod(undefined, calls),
        testMatchOutcome: createCallbackMethod({ matchedRules: [] }, calls),
        updateDynamicRules: createCallbackMethod(undefined, calls),
        updateEnabledRulesets: createCallbackMethod(undefined, calls),
        updateSessionRules: createCallbackMethod(undefined, calls),
        updateStaticRules: createCallbackMethod(undefined, calls),
        onRuleMatchedDebug,
      },
    };
    const dnr = createDeclarativeNetRequestApi(chromeAdapterFor(api));
    const updateOptions = { removeRuleIds: [1], addRules: [rule] };

    expect(dnr.DYNAMIC_RULESET_ID).toBe('_dynamic');
    expect(dnr.SESSION_RULESET_ID).toBe('_session');
    expect(dnr.MAX_NUMBER_OF_DYNAMIC_RULES).toBe(30000);
    expect(dnr.GETMATCHEDRULES_QUOTA_INTERVAL).toBe(10);
    await expect(dnr.getAvailableStaticRuleCount()).resolves.toBe(25000);
    await expect(dnr.getDisabledRuleIds({ rulesetId: 'ruleset_1' })).resolves.toEqual([2]);
    await expect(dnr.getDynamicRules({ ruleIds: [1] })).resolves.toEqual([rule]);
    await expect(dnr.getEnabledRulesets()).resolves.toEqual(['ruleset_1']);
    await expect(dnr.getMatchedRules({ tabId: -1 })).resolves.toEqual({
      rulesMatchedInfo: [],
    });
    await expect(dnr.getSessionRules()).resolves.toEqual([]);
    await expect(dnr.isRegexSupported({ regex: '^https://example\\.com/' })).resolves.toEqual({
      isSupported: true,
    });
    await expect(dnr.setExtensionActionOptions({ displayActionCountAsBadgeText: true })).resolves.toBeUndefined();
    await expect(
      dnr.testMatchOutcome({ type: 'main_frame', url: 'https://example.com/' }),
    ).resolves.toEqual({ matchedRules: [] });
    await expect(dnr.updateDynamicRules(updateOptions)).resolves.toBeUndefined();
    await expect(dnr.updateEnabledRulesets({ enableRulesetIds: ['ruleset_1'] })).resolves.toBeUndefined();
    await expect(dnr.updateSessionRules(updateOptions)).resolves.toBeUndefined();
    await expect(
      dnr.updateStaticRules({ rulesetId: 'ruleset_1', disableRuleIds: [2] }),
    ).resolves.toBeUndefined();
    expect(calls).toEqual([
      [],
      [{ rulesetId: 'ruleset_1' }],
      [{ ruleIds: [1] }],
      [],
      [{ tabId: -1 }],
      [undefined],
      [{ regex: '^https://example\\.com/' }],
      [{ displayActionCountAsBadgeText: true }],
      [{ type: 'main_frame', url: 'https://example.com/' }],
      [updateOptions],
      [{ enableRulesetIds: ['ruleset_1'] }],
      [updateOptions],
      [{ rulesetId: 'ruleset_1', disableRuleIds: [2] }],
    ]);
    expect(dnr.onRuleMatchedDebug).toBe(onRuleMatchedDebug);
  });

  it('exposes Firefox-specific quota constants and native promises', async () => {
    const api = {
      declarativeNetRequest: {
        MAX_NUMBER_OF_DISABLED_STATIC_RULES: 5000,
        MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES: 5000,
        getDynamicRules: () => Promise.resolve([]),
      },
    };
    const dnr = createDeclarativeNetRequestApi(firefoxAdapterFor(api));

    expect(dnr.MAX_NUMBER_OF_DISABLED_STATIC_RULES).toBe(5000);
    expect(dnr.MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES).toBe(5000);
    await expect(dnr.getDynamicRules()).resolves.toEqual([]);
  });
});

describe('userScripts module', () => {
  it('registers, queries, injects, and unregisters user scripts', async () => {
    const calls: unknown[][] = [];
    const script: RegisteredUserScript = {
      id: 'hello',
      js: [{ code: 'console.log("hello");' }],
      matches: ['*://example.com/*'],
      runAt: 'document_idle',
      world: 'USER_SCRIPT',
    };
    const api = {
      userScripts: {
        configureWorld: createCallbackMethod(undefined, calls),
        execute: createCallbackMethod([], calls),
        getScripts: createCallbackMethod([script], calls),
        getWorldConfigurations: createCallbackMethod([], calls),
        register: createCallbackMethod(undefined, calls),
        resetWorldConfiguration: createCallbackMethod(undefined, calls),
        unregister: createCallbackMethod(undefined, calls),
        update: createCallbackMethod(undefined, calls),
      },
    };
    const userScripts = createUserScriptsApi(chromeAdapterFor(api));
    const injection = {
      js: [{ code: 'console.log("hi");' }],
      target: { tabId: 1 },
      world: 'USER_SCRIPT' as const,
    };

    await expect(userScripts.configureWorld({ worldId: 'custom' })).resolves.toBeUndefined();
    await expect(userScripts.execute(injection)).resolves.toEqual([]);
    await expect(userScripts.getScripts({ ids: ['hello'] })).resolves.toEqual([script]);
    await expect(userScripts.getWorldConfigurations()).resolves.toEqual([]);
    await expect(userScripts.register([script])).resolves.toBeUndefined();
    await expect(userScripts.resetWorldConfiguration('custom')).resolves.toBeUndefined();
    await expect(userScripts.unregister({ ids: ['hello'] })).resolves.toBeUndefined();
    await expect(userScripts.update([script])).resolves.toBeUndefined();
    expect(calls).toEqual([
      [{ worldId: 'custom' }],
      [injection],
      [{ ids: ['hello'] }],
      [],
      [[script]],
      ['custom'],
      [{ ids: ['hello'] }],
      [[script]],
    ]);
  });

  it('supports Firefox native promises with optional arguments', async () => {
    const calls: unknown[][] = [];
    const api = {
      userScripts: {
        getScripts: (...args: unknown[]) => {
          calls.push(args);
          return Promise.resolve([]);
        },
        resetWorldConfiguration: () => Promise.resolve(undefined),
      },
    };
    const userScripts = createUserScriptsApi(firefoxAdapterFor(api));

    await expect(userScripts.getScripts()).resolves.toEqual([]);
    await expect(userScripts.resetWorldConfiguration()).resolves.toBeUndefined();
    expect(calls).toEqual([[undefined]]);
  });
});

describe('shared foundation modules', () => {
  it('resolves DNS hostnames on Chrome and Firefox', async () => {
    const calls: unknown[][] = [];
    const chromeDns = createDnsApi(
      chromeAdapterFor({
        dns: {
          resolve: createCallbackMethod({ address: '192.0.2.1', resultCode: 0 }, calls),
        },
      }),
    );
    const firefoxDns = createDnsApi(
      firefoxAdapterFor({
        dns: {
          resolve: (...args: unknown[]) => {
            calls.push(args);
            return Promise.resolve({ addresses: ['192.0.2.1'] });
          },
        },
      }),
    );

    await expect(chromeDns.resolve('example.com')).resolves.toEqual({
      address: '192.0.2.1',
      resultCode: 0,
    });
    await expect(
      firefoxDns.resolve('example.com', ['bypass_cache', 'canonical_name']),
    ).resolves.toEqual({ addresses: ['192.0.2.1'] });
    expect(calls).toEqual([
      ['example.com'],
      ['example.com', ['bypass_cache', 'canonical_name']],
    ]);
  });

  it('reads open or closed shadow roots synchronously', () => {
    const element = { tagName: 'DIV' } as unknown as HTMLElement;
    const shadowRoot = { mode: 'closed' } as unknown as ShadowRoot;
    const calls: unknown[][] = [];
    const dom = createDomApi(
      chromeAdapterFor({
        dom: {
          openOrClosedShadowRoot: (...args: unknown[]) => {
            calls.push(args);
            return shadowRoot;
          },
        },
      }),
    );

    expect(dom.openOrClosedShadowRoot(element)).toBe(shadowRoot);
    expect(calls).toEqual([[element]]);
  });

  it('delegates extension utilities and optional Firefox members', async () => {
    const calls: unknown[][] = [];
    const onRequest = createEvent();
    const onRequestExternal = createEvent();
    const extension = createExtensionApi(
      firefoxAdapterFor({
        extension: {
          inIncognitoContext: true,
          lastError: { message: 'boom' },
          getBackgroundPage: () => ({ id: 'background' }),
          getViews: (...args: unknown[]) => {
            calls.push(args);
            return [{ id: 'popup' }];
          },
          getExtensionTabs: () => [],
          getURL: (path: string) => `moz-extension://id/${path}`,
          isAllowedFileSchemeAccess: () => Promise.resolve(true),
          isAllowedIncognitoAccess: () => Promise.resolve(false),
          setUpdateUrlData: (...args: unknown[]) => calls.push(args),
          onRequest,
          onRequestExternal,
        },
      }),
    );

    expect(extension.inIncognitoContext).toBe(true);
    expect(extension.lastError).toEqual({ message: 'boom' });
    expect(extension.getBackgroundPage()).toEqual({ id: 'background' });
    expect(extension.getViews({ type: 'popup' })).toEqual([{ id: 'popup' }]);
    expect(extension.getExtensionTabs?.()).toEqual([]);
    expect(extension.getURL?.('index.html')).toBe('moz-extension://id/index.html');
    await expect(extension.isAllowedFileSchemeAccess()).resolves.toBe(true);
    await expect(extension.isAllowedIncognitoAccess()).resolves.toBe(false);
    extension.setUpdateUrlData('utm_source=test');
    expect(extension.onRequest).toBe(onRequest);
    expect(extension.onRequestExternal).toBe(onRequestExternal);
    expect(calls).toEqual([[{ type: 'popup' }], ['utm_source=test']]);
  });

  it('reads, sets, and clears privacy and proxy ChromeSettings', async () => {
    const calls: unknown[][] = [];
    const privacyOnChange = createEvent();
    const proxyOnChange = createEvent();
    const proxyOnError = createEvent();
    const setting = (onChange: unknown, result: unknown) => ({
      clear: createCallbackMethod(undefined, calls),
      get: createCallbackMethod(result, calls),
      set: createCallbackMethod(undefined, calls),
      onChange,
    });
    const privacy = createPrivacyApi(
      chromeAdapterFor({
        privacy: {
          services: {
            safeBrowsingEnabled: setting(privacyOnChange, {
              value: true,
              levelOfControl: 'controllable_by_this_extension',
            }),
          },
        },
      }),
    );
    const proxy = createProxyApi(
      chromeAdapterFor({
        proxy: {
          settings: setting(proxyOnChange, {
            value: { mode: 'system' },
            levelOfControl: 'not_controllable',
          }),
          onProxyError: proxyOnError,
        },
      }),
    );

    await expect(
      privacy.services.safeBrowsingEnabled.get({ incognito: false }),
    ).resolves.toEqual({
      value: true,
      levelOfControl: 'controllable_by_this_extension',
    });
    await expect(
      privacy.services.safeBrowsingEnabled.set({ value: false }),
    ).resolves.toBeUndefined();
    await expect(privacy.services.safeBrowsingEnabled.clear()).resolves.toBeUndefined();
    expect(privacy.services.safeBrowsingEnabled.onChange).toBe(privacyOnChange);
    await expect(proxy.settings.get()).resolves.toEqual({
      value: { mode: 'system' },
      levelOfControl: 'not_controllable',
    });
    expect(proxy.settings.onChange).toBe(proxyOnChange);
    expect(proxy.onProxyError).toBe(proxyOnError);
    expect(calls).toEqual([
      [{ incognito: false }],
      [{ value: false }],
      [],
      [],
    ]);
  });

  it('queries public suffix domains synchronously', () => {
    const calls: unknown[][] = [];
    const publicSuffix = createPublicSuffixApi(
      chromeAdapterFor({
        publicSuffix: {
          getDomain: (...args: unknown[]) => {
            calls.push(args);
            return 'example.com';
          },
          getKnownSuffix: () => 'com',
          isKnownSuffix: () => true,
        },
      }),
    );

    expect(publicSuffix.getDomain('www.example.com', { encoding: 'display' })).toBe(
      'example.com',
    );
    expect(publicSuffix.getKnownSuffix('www.example.com')).toBe('com');
    expect(publicSuffix.isKnownSuffix('com')).toBe(true);
    expect(calls).toEqual([['www.example.com', { encoding: 'display' }]]);
  });
});
