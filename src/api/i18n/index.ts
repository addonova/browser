import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  GetMessageOptions,
  I18nApi,
  LanguageCode,
  LanguageDetectionResult,
} from '../../types/i18n.ts';
import { callAsync, callSync } from '../helpers.ts';

export function createI18nApi(adapter: BrowserAdapter): I18nApi {
  return {
    getMessage(
      messageName: string,
      substitutions?: string | readonly string[],
      options?: GetMessageOptions,
    ): string {
      const args: unknown[] = [messageName];

      if (substitutions !== undefined) {
        args.push(substitutions);
      } else if (options !== undefined) {
        args.push(undefined);
      }
      if (options !== undefined) {
        args.push(options);
      }

      return callSync<string>(adapter, ['i18n', 'getMessage'], ...args);
    },
    getUILanguage(): string {
      return callSync<string>(adapter, ['i18n', 'getUILanguage']);
    },
    getAcceptLanguages(): Promise<LanguageCode[]> {
      return callAsync<LanguageCode[]>(adapter, ['i18n', 'getAcceptLanguages']);
    },
    detectLanguage(text: string): Promise<LanguageDetectionResult> {
      return callAsync<LanguageDetectionResult>(
        adapter,
        ['i18n', 'detectLanguage'],
        text,
      );
    },
  };
}


export type {
  DetectedLanguage,
  GetMessageOptions,
  I18nApi,
  LanguageCode,
  LanguageDetectionResult,
} from '../../types/i18n.ts';
