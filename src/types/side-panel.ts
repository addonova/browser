import type { BrowserEvent } from '../shared/events.ts';

export type Side = 'left' | 'right' | (string & {});

export interface CloseOptions {
  readonly tabId?: number;
  readonly windowId?: number;
}

export interface GetPanelOptions {
  readonly tabId?: number;
}

export interface OpenOptions {
  readonly tabId?: number;
  readonly windowId?: number;
}

export interface PanelBehavior {
  readonly openPanelOnActionClick?: boolean;
}

export interface PanelClosedInfo {
  readonly path: string;
  readonly tabId?: number;
  readonly windowId: number;
}

export interface PanelLayout {
  readonly side: Side;
}

export interface PanelOpenedInfo {
  readonly path: string;
  readonly tabId?: number;
  readonly windowId: number;
}

export interface PanelOptions {
  readonly enabled?: boolean;
  readonly path?: string;
  readonly tabId?: number;
}

export interface SidePanel {
  readonly default_path: string;
}

export interface SidePanelApi {
  close(options: CloseOptions): Promise<void>;
  getLayout(): Promise<PanelLayout>;
  getOptions(options: GetPanelOptions): Promise<PanelOptions>;
  getPanelBehavior(): Promise<PanelBehavior>;
  open(options: OpenOptions): Promise<void>;
  setOptions(options: PanelOptions): Promise<void>;
  setPanelBehavior(behavior: PanelBehavior): Promise<void>;
  readonly onClosed: BrowserEvent<(info: PanelClosedInfo) => void>;
  readonly onOpened: BrowserEvent<(info: PanelOpenedInfo) => void>;
}
