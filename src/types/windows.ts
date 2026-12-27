import type {
  BrowserEvent,
  FilteredBrowserEvent,
} from '../shared/events.ts';
import type { Tab, WindowType } from './tabs.ts';

export type CreateType = 'normal' | 'popup' | 'panel';
export type WindowState =
  | 'normal'
  | 'minimized'
  | 'maximized'
  | 'fullscreen'
  | 'locked-fullscreen';
export type QueryOptions = WindowGetInfo;

export interface WindowEventFilter {
  readonly windowTypes?: readonly (WindowType | (string & {}))[];
}

export interface Window {
  readonly id?: number;
  readonly focused: boolean;
  readonly incognito: boolean;
  readonly type?: WindowType | (string & {});
  readonly state?: WindowState | (string & {});
  readonly alwaysOnTop: boolean;
  readonly tabs?: readonly Tab[];
  readonly width?: number;
  readonly height?: number;
  readonly left?: number;
  readonly top?: number;
  readonly sessionId?: string;
  [key: string]: unknown;
}

export interface WindowGetInfo {
  readonly populate?: boolean;
  readonly windowTypes?: readonly (WindowType | (string & {}))[];
  [key: string]: unknown;
}

export interface WindowCreateProperties {
  readonly url?: string | readonly string[];
  readonly tabId?: number;
  readonly type?: CreateType | (string & {});
  readonly state?: WindowState | (string & {});
  readonly incognito?: boolean;
  readonly focused?: boolean;
  readonly width?: number;
  readonly height?: number;
  readonly left?: number;
  readonly top?: number;
  readonly setSelfAsOpener?: boolean;
  [key: string]: unknown;
}

export interface WindowUpdateProperties {
  readonly focused?: boolean;
  readonly drawAttention?: boolean;
  readonly state?: WindowState | (string & {});
  readonly left?: number;
  readonly top?: number;
  readonly width?: number;
  readonly height?: number;
  [key: string]: unknown;
}

export interface WindowsApi {
  get(windowId: number, getInfo?: WindowGetInfo): Promise<Window>;
  getCurrent(getInfo?: WindowGetInfo): Promise<Window>;
  getLastFocused(getInfo?: WindowGetInfo): Promise<Window>;
  create(createData?: WindowCreateProperties): Promise<Window>;
  update(
    windowId: number,
    updateInfo: WindowUpdateProperties,
  ): Promise<Window>;
  remove(windowId: number): Promise<void>;
  getAll(getInfo?: WindowGetInfo): Promise<Window[]>;
  readonly onCreated: FilteredBrowserEvent<
    (window: Window) => void,
    WindowEventFilter
  >;
  readonly onRemoved: FilteredBrowserEvent<
    (windowId: number) => void,
    WindowEventFilter
  >;
  readonly onFocusChanged: FilteredBrowserEvent<
    (windowId: number) => void,
    WindowEventFilter
  >;
  readonly onBoundsChanged: BrowserEvent<(window: Window) => void>;
  readonly WINDOW_ID_CURRENT?: number | undefined;
  readonly WINDOW_ID_NONE?: number | undefined;
}
