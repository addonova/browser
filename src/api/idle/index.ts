import type { BrowserAdapter } from '../../adapters/types.ts';
import type { IdleApi, IdleState } from '../../types/idle.ts';
import {
  callAsync,
  callSync,
  requireEvent,
} from '../helpers.ts';
import { withIdleNativeNamespace } from '../native-namespaces.ts';

export function createIdleApi(adapter: BrowserAdapter): IdleApi {
  adapter = withIdleNativeNamespace(adapter);
  return {
    getAutoLockDelay(): Promise<number> {
      return callAsync<number>(adapter, ['idle', 'getAutoLockDelay']);
    },
    queryState(detectionIntervalInSeconds: number): Promise<IdleState> {
      return callAsync<IdleState>(
        adapter,
        ['idle', 'queryState'],
        detectionIntervalInSeconds,
      );
    },
    setDetectionInterval(intervalInSeconds: number): void {
      return callSync<void>(
        adapter,
        ['idle', 'setDetectionInterval'],
        intervalInSeconds,
      );
    },
    get onStateChanged() {
      return requireEvent<
        IdleApi['onStateChanged']
      >(adapter, ['idle', 'onStateChanged']);
    },
  };
}

export type { IdleApi, IdleState } from '../../types/idle.ts';
