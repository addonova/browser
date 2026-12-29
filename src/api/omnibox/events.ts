import type { BrowserAdapter } from '../../adapters/types.ts';
import type { OmniboxApi } from '../../types/omnibox.ts';
import { defineEventGetters } from '../helpers.ts';

export type OmniboxEvents = Pick<
  OmniboxApi,
  | 'onDeleteSuggestion'
  | 'onInputCancelled'
  | 'onInputChanged'
  | 'onInputEntered'
  | 'onInputStarted'
>;

export function createOmniboxEvents(adapter: BrowserAdapter): OmniboxEvents {
  return defineEventGetters<OmniboxApi, keyof OmniboxEvents>(
    adapter,
    ['omnibox'],
    [
      'onDeleteSuggestion',
      'onInputCancelled',
      'onInputChanged',
      'onInputEntered',
      'onInputStarted',
    ],
  );
}
