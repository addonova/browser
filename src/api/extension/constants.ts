import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  ExtensionApi,
  ExtensionLastError,
} from '../../types/extension.ts';
import {
  composeApi,
  defineConstantGetters,
  readNamespaceConstant,
} from '../helpers.ts';

export type ExtensionConstants = Pick<
  ExtensionApi,
  'inIncognitoContext' | 'lastError'
>;

const namespace = 'extension' as const;

export function createExtensionConstants(
  adapter: BrowserAdapter,
): ExtensionConstants {
  return composeApi(
    defineConstantGetters(adapter, [namespace], {
      inIncognitoContext: false as const,
    }),
    {
      get lastError(): ExtensionLastError | undefined {
        return readNamespaceConstant<ExtensionLastError>(adapter, [
          namespace,
          'lastError',
        ]);
      },
    },
  );
}
