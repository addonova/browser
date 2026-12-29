import type { BrowserAdapter } from '../../adapters/types.ts';
import type { BrowserEvent } from '../../shared/events.ts';
import type {
  ExtensionApi,
  ExtensionRequestListener,
} from '../../types/extension.ts';
import { tryGetEvent } from '../helpers.ts';

export type ExtensionEvents = Pick<
  ExtensionApi,
  'onRequest' | 'onRequestExternal'
>;

export function createExtensionEvents(
  adapter: BrowserAdapter,
): ExtensionEvents {
  return {
    get onRequest(): BrowserEvent<ExtensionRequestListener> | undefined {
      return tryGetEvent<BrowserEvent<ExtensionRequestListener>>(adapter, [
        'extension',
        'onRequest',
      ]);
    },
    get onRequestExternal(): BrowserEvent<ExtensionRequestListener> | undefined {
      return tryGetEvent<BrowserEvent<ExtensionRequestListener>>(adapter, [
        'extension',
        'onRequestExternal',
      ]);
    },
  };
}
