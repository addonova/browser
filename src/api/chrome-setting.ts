import type { BrowserAdapter } from '../adapters/types.ts';
import type {
  ChromeSetting,
  ChromeSettingClearDetails,
  ChromeSettingGetDetails,
  ChromeSettingGetResult,
  ChromeSettingSetDetails,
} from '../types/types.ts';
import {
  callAsync,
  requireEvent,
  type ApiPath,
} from './helpers.ts';

export function createChromeSetting<T>(
  adapter: BrowserAdapter,
  path: ApiPath,
): ChromeSetting<T> {
  return {
    clear(details?: ChromeSettingClearDetails): Promise<void> {
      return details === undefined
        ? callAsync<void>(adapter, [...path, 'clear'])
        : callAsync<void>(adapter, [...path, 'clear'], details);
    },
    get(
      details?: ChromeSettingGetDetails,
    ): Promise<ChromeSettingGetResult<T>> {
      return details === undefined
        ? callAsync<ChromeSettingGetResult<T>>(adapter, [...path, 'get'])
        : callAsync<ChromeSettingGetResult<T>>(
            adapter,
            [...path, 'get'],
            details,
          );
    },
    set(details: ChromeSettingSetDetails<T>): Promise<void> {
      return callAsync<void>(adapter, [...path, 'set'], details);
    },
    get onChange() {
      return requireEvent<ChromeSetting<T>['onChange']>(adapter, [
        ...path,
        'onChange',
      ]);
    },
  };
}
