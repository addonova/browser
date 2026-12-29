import type { BrowserAdapter } from '../../adapters/types.ts';
import type { WindowsApi } from '../../types/windows.ts';
import { composeApi } from '../helpers.ts';
import { createWindowConstants } from './constants.ts';
import { createWindowEvents } from './events.ts';
import { createWindowMethods } from './methods.ts';

export function createWindowsApi(adapter: BrowserAdapter): WindowsApi {
  return composeApi(
    createWindowMethods(adapter),
    createWindowEvents(adapter),
    createWindowConstants(adapter),
  );
}

export { createWindowConstants } from './constants.ts';
export { createWindowEvents } from './events.ts';
export { createWindowMethods } from './methods.ts';

export type {
  CreateType,
  QueryOptions,
  Window,
  WindowCreateProperties,
  WindowGetInfo,
  WindowsApi,
  WindowEventFilter,
  WindowState,
  WindowUpdateProperties,
} from '../../types/windows.ts';
