import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DomApi } from '../../types/dom.ts';
import { callSync } from '../helpers.ts';

export function createDomApi(adapter: BrowserAdapter): DomApi {
  return {
    openOrClosedShadowRoot(element: HTMLElement): ShadowRoot | null {
      return callSync<ShadowRoot | null>(
        adapter,
        ['dom', 'openOrClosedShadowRoot'],
        element,
      );
    },
  };
}

export type { DomApi } from '../../types/dom.ts';
