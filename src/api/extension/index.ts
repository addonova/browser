import type { BrowserAdapter } from '../../adapters/types.ts';
import type { ExtensionApi } from '../../types/extension.ts';
import { composeApi } from '../helpers.ts';
import { createExtensionConstants } from './constants.ts';
import { createExtensionEvents } from './events.ts';
import { createExtensionMethods } from './methods.ts';
import { createExtensionProperties } from './properties.ts';

export function createExtensionApi(adapter: BrowserAdapter): ExtensionApi {
  return composeApi(
    createExtensionMethods(adapter),
    createExtensionConstants(adapter),
    createExtensionProperties(adapter),
    createExtensionEvents(adapter),
  );
}

export { createExtensionConstants } from './constants.ts';
export { createExtensionEvents } from './events.ts';
export { createExtensionMethods } from './methods.ts';
export { createExtensionProperties } from './properties.ts';

export type {
  ExtensionApi,
  ExtensionLastError,
  ExtensionRequestListener,
  ExtensionViewFetchProperties,
  ExtensionViewType,
} from '../../types/extension.ts';
