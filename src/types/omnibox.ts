import type { BrowserEvent } from '../shared/events.ts';

export type DescriptionStyleType = 'url' | 'match' | 'dim' | (string & {});

export type OnInputEnteredDisposition =
  | 'currentTab'
  | 'newForegroundTab'
  | 'newBackgroundTab'
  | (string & {});

export interface DefaultSuggestResult {
  readonly description: string;
}

export interface SuggestResult {
  readonly content: string;
  readonly description: string;
  readonly deletable?: boolean;
}

export type SuggestCallback = (
  suggestResults: readonly SuggestResult[],
) => void;

export interface OmniboxApi {
  setDefaultSuggestion(
    suggestion: DefaultSuggestResult,
  ): Promise<void>;
  readonly onDeleteSuggestion: BrowserEvent<(text: string) => void>;
  readonly onInputCancelled: BrowserEvent<() => void>;
  readonly onInputChanged: BrowserEvent<
    (text: string, suggest: SuggestCallback) => void
  >;
  readonly onInputEntered: BrowserEvent<
    (text: string, disposition: OnInputEnteredDisposition) => void
  >;
  readonly onInputStarted: BrowserEvent<() => void>;
}
