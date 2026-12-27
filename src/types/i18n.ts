export type LanguageCode = string;

export interface GetMessageOptions {
  readonly escapeLt?: boolean;
}

export interface DetectedLanguage {
  readonly language: LanguageCode;
  readonly percentage: number;
}

export interface LanguageDetectionResult {
  readonly isReliable: boolean;
  readonly languages: readonly DetectedLanguage[];
}

export interface I18nApi {
  getMessage(
    messageName: string,
    substitutions?: string | readonly string[],
    options?: GetMessageOptions,
  ): string;
  getUILanguage(): string;
  getAcceptLanguages(): Promise<LanguageCode[]>;
  detectLanguage(text: string): Promise<LanguageDetectionResult>;
}
