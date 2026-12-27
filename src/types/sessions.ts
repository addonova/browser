import type { BrowserEvent } from '../shared/events.ts';

export interface SessionTab {
  readonly id?: number;
  readonly url?: string;
  readonly title?: string;
  readonly sessionId?: string;
  readonly [key: string]: unknown;
}

export interface SessionWindow {
  readonly id?: number;
  readonly tabs?: readonly SessionTab[];
  readonly [key: string]: unknown;
}

export interface Session {
  readonly lastModified: number;
  readonly tab?: SessionTab;
  readonly window?: SessionWindow;
}

export interface Filter {
  readonly maxResults?: number;
  readonly [key: string]: unknown;
}

export interface SessionsFilter extends Filter {
  readonly since?: number;
}

export interface Device {
  readonly deviceName: string;
  readonly sessions: readonly Session[];
}

export interface SessionsApi {
  getDevices(filter?: Filter): Promise<Device[]>;
  getRecentlyClosed(filter?: SessionsFilter): Promise<Session[]>;
  restore(sessionId?: string): Promise<Session>;
  readonly MAX_SESSION_RESULTS?: number | undefined;
  readonly onChanged: BrowserEvent<() => void>;
}
