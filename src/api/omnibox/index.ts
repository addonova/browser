import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  DefaultSuggestResult,
  OmniboxApi,
} from '../../types/omnibox.ts';
import {
  callAsync,
  requireEvent,
} from '../helpers.ts';

export function createOmniboxApi(adapter: BrowserAdapter): OmniboxApi {
  return {
    setDefaultSuggestion(
      suggestion: DefaultSuggestResult,
    ): Promise<void> {
      return callAsync<void>(
        adapter,
        ['omnibox', 'setDefaultSuggestion'],
        suggestion,
      );
    },
    get onDeleteSuggestion() {
      return requireEvent<
        OmniboxApi['onDeleteSuggestion']
      >(adapter, ['omnibox', 'onDeleteSuggestion']);
    },
    get onInputCancelled() {
      return requireEvent<
        OmniboxApi['onInputCancelled']
      >(adapter, ['omnibox', 'onInputCancelled']);
    },
    get onInputChanged() {
      return requireEvent<
        OmniboxApi['onInputChanged']
      >(adapter, ['omnibox', 'onInputChanged']);
    },
    get onInputEntered() {
      return requireEvent<
        OmniboxApi['onInputEntered']
      >(adapter, ['omnibox', 'onInputEntered']);
    },
    get onInputStarted() {
      return requireEvent<
        OmniboxApi['onInputStarted']
      >(adapter, ['omnibox', 'onInputStarted']);
    },
  };
}

export type {
  DefaultSuggestResult,
  DescriptionStyleType,
  OmniboxApi,
  OnInputEnteredDisposition,
  SuggestCallback,
  SuggestResult,
} from '../../types/omnibox.ts';
