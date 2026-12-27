import { expect, it } from '@guchho/test';

import type {
  ActionApi,
  ActionArea,
  AlarmsApi,
  BookmarksApi,
  CaptureInfo,
  Browser,
  BrowserTarget,
  CommandsApi,
  ContextMenusApi,
  CookiesApi,
  Device,
  DownloadsApi,
  ExtensionContext,
  Frame,
  GetFrameResult,
  I18nApi,
  LanguageCode,
  Manifest,
  NotificationsApi,
  OffscreenApi,
  PermissionsApi,
  Port,
  RuntimeApi,
  ScriptingApi,
  SessionsApi,
  StorageApi,
  StorageArea,
  Tab,
  TabCaptureApi,
  TabsApi,
  WebNavigationApi,
  WebRequestApi,
  Window,
  WindowsApi,
} from '../../src/index.ts';

type Equal<Left, Right> =
  (<Value>() => Value extends Left ? 1 : 2) extends
  (<Value>() => Value extends Right ? 1 : 2)
    ? true
    : false;

type Expect<Value extends true> = Value;

declare const runtimeApi: RuntimeApi;

type ManifestResult = ReturnType<
  typeof runtimeApi.getManifest<Manifest>
>;

type PublicTargetSurface = Expect<
  Equal<
    BrowserTarget,
    'chrome' | 'chromium' | 'edge' | 'firefox' | 'opera' | 'naver'
  >
>;

type CoreSurface = [
  Expect<Equal<ManifestResult, Manifest>>,
  Expect<Equal<ReturnType<RuntimeApi['sendMessage']>, Promise<unknown>>>,
  Expect<Equal<StorageApi['local'], StorageArea>>,
  Expect<
    Equal<ReturnType<StorageApi['getBytesInUse']>, Promise<number>>
  >,
  Expect<Equal<ReturnType<TabsApi['query']>, Promise<Tab[]>>>,
  Expect<Equal<ReturnType<TabsApi['sendMessage']>, Promise<unknown>>>,
  Expect<Equal<ReturnType<WindowsApi['getCurrent']>, Promise<Window>>>,
  Expect<Equal<ActionApi['area'], ActionArea | null>>,
  Expect<
    Equal<
      ReturnType<PermissionsApi['contains']>,
      Promise<boolean>
    >
  >,
  Expect<Equal<Browser['runtime'], RuntimeApi>>,
  Expect<Equal<Browser['storage'], StorageApi>>,
  Expect<Equal<Browser['tabs'], TabsApi>>,
  Expect<Equal<Browser['windows'], WindowsApi>>,
  Expect<Equal<Browser['action'], ActionApi>>,
  Expect<Equal<Browser['permissions'], PermissionsApi>>,
  Expect<Equal<Browser['alarms'], AlarmsApi>>,
  Expect<Equal<Browser['bookmarks'], BookmarksApi>>,
  Expect<Equal<Browser['commands'], CommandsApi>>,
  Expect<Equal<Browser['contextMenus'], ContextMenusApi>>,
  Expect<Equal<Browser['cookies'], CookiesApi>>,
  Expect<Equal<Browser['downloads'], DownloadsApi>>,
  Expect<Equal<Browser['i18n'], I18nApi>>,
  Expect<Equal<Browser['notifications'], NotificationsApi>>,
  Expect<Equal<Browser['scripting'], ScriptingApi>>,
  Expect<Equal<Browser['sessions'], SessionsApi>>,
  Expect<
    Equal<
      ReturnType<RuntimeApi['getContexts']>,
      Promise<ExtensionContext[]>
    >
  >,
  Expect<Equal<Browser['webNavigation'], WebNavigationApi>>,
  Expect<Equal<Browser['webRequest'], WebRequestApi>>,
  Expect<
    Equal<ReturnType<WebRequestApi['handlerBehaviorChanged']>, Promise<void>>
  >,
  Expect<
    Equal<
      Extract<
        keyof WebRequestApi,
        'filterResponseData' | 'getSecurityInfo'
      >,
      never
    >
  >,
  Expect<
    Equal<
      Extract<
        keyof TabsApi,
        'executeScript' | 'insertCSS' | 'removeCSS'
      >,
      never
    >
  >,
];

it('exposes the typed core API surface', () => {
  const surface: CoreSurface = [
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
  ];

  expect(surface.every(Boolean)).toBe(true);
});

type ParitySurface = [
  Expect<Equal<ReturnType<TabsApi['captureVisibleTab']>, Promise<string>>>,
  Expect<
    Equal<
      ReturnType<TabsApi['connect']>,
      Port
    >
  >,
  Expect<Equal<ReturnType<TabsApi['createSplit']>, Promise<number>>>,
  Expect<Equal<ReturnType<TabsApi['getCurrent']>, Promise<Tab | undefined>>>,
  Expect<Equal<ReturnType<WindowsApi['get']>, Promise<Window>>>,
  Expect<Equal<ReturnType<WindowsApi['getLastFocused']>, Promise<Window>>>,
  Expect<
    Equal<
      ReturnType<WebNavigationApi['getAllFrames']>,
      Promise<Frame[] | null | undefined>
    >
  >,
  Expect<
    Equal<
      ReturnType<WebNavigationApi['getFrame']>,
      Promise<GetFrameResult | null | undefined>
    >
  >,
  Expect<Equal<ReturnType<TabCaptureApi['capture']>, Promise<MediaStream>>>,
  Expect<
    Equal<ReturnType<TabCaptureApi['getCapturedTabs']>, Promise<CaptureInfo[]>>
  >,
  Expect<
    Equal<ReturnType<I18nApi['getAcceptLanguages']>, Promise<LanguageCode[]>>
  >,
  Expect<Equal<ReturnType<OffscreenApi['hasDocument']>, Promise<boolean>>>,
  Expect<
    Equal<ReturnType<PermissionsApi['addHostAccessRequest']>, Promise<void>>
  >,
  Expect<Equal<ReturnType<SessionsApi['getDevices']>, Promise<Device[]>>>,
  Expect<
    Equal<
      Parameters<CommandsApi['onCommand']['addListener']>[0],
      (command: string, tab?: Tab) => void
    >
  >,
];

it('exposes typed parity methods and types', () => {
  const assertions: ParitySurface = [
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
    true,
  ];

  expect(assertions.every(Boolean)).toBe(true);
});

it('keeps the public target type exact', () => {
  const assertion: PublicTargetSurface = true;

  expect(assertion).toBe(true);
});
