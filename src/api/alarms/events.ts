import type { BrowserAdapter } from '../../adapters/types.ts';
import type { AlarmsApi } from '../../types/alarms.ts';
import { defineEventGetters } from '../helpers.ts';

export type AlarmsEvents = Pick<AlarmsApi, 'onAlarm'>;

export function createAlarmsEvents(
  adapter: BrowserAdapter,
): AlarmsEvents {
  return defineEventGetters<AlarmsApi, keyof AlarmsEvents>(
    adapter,
    ['alarms'],
    ['onAlarm'],
  );
}
