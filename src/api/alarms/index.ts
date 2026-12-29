import type { BrowserAdapter } from '../../adapters/types.ts';
import type { AlarmsApi } from '../../types/alarms.ts';
import { composeApi } from '../helpers.ts';
import { withAlarmsNativeNamespace } from '../native-namespaces.ts';
import { createAlarmsEvents } from './events.ts';
import { createAlarmsMethods } from './methods.ts';

export function createAlarmsApi(adapter: BrowserAdapter): AlarmsApi {
  const nativeAdapter = withAlarmsNativeNamespace(adapter);

  return composeApi(
    createAlarmsMethods(nativeAdapter),
    createAlarmsEvents(nativeAdapter),
  );
}

export { createAlarmsEvents } from './events.ts';
export { createAlarmsMethods } from './methods.ts';

export type {
  Alarm,
  AlarmCreateInfo,
  AlarmsApi,
} from '../../types/alarms.ts';
