import type { BrowserAdapter } from '../../adapters/types.ts';
import type { DefaultSuggestResult, OmniboxApi } from '../../types/omnibox.ts';
import { callAsync, composeApi } from '../helpers.ts';
import { createOmniboxEvents } from './events.ts';

export function createOmniboxApi(adapter: BrowserAdapter): OmniboxApi {
  return composeApi(
    {
      setDefaultSuggestion(
        suggestion: DefaultSuggestResult,
      ): Promise<void> {
        return callAsync<void>(
          adapter,
          ['omnibox', 'setDefaultSuggestion'],
          suggestion,
        );
      },
    },
    createOmniboxEvents(adapter),
  );
}

export { createOmniboxEvents } from './events.ts';

export type {
  DefaultSuggestResult,
  DescriptionStyleType,
  OmniboxApi,
  OnInputEnteredDisposition,
  SuggestCallback,
  SuggestResult,
} from '../../types/omnibox.ts';
