import type { BrowserEvent } from '../shared/events.ts';

export type IdleState = 'active' | 'idle' | 'locked' | (string & {});

export interface IdleApi {
  getAutoLockDelay(): Promise<number>;
  queryState(detectionIntervalInSeconds: number): Promise<IdleState>;
  setDetectionInterval(intervalInSeconds: number): void;
  readonly onStateChanged: BrowserEvent<(newState: IdleState) => void>;
}
