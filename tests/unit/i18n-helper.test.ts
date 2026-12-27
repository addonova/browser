import { describe, expect, it } from '@guchho/test';

import { clearAdapterCache } from '../../src/browser/resolve.ts';
import {
  createI18nHelper,
  formatMessage,
} from '../../src/i18n/index.ts';

describe('i18n helpers', () => {
  it('formats numeric substitutions', () => {
    expect(formatMessage('Hello $1, you have $2 items.', ['Ada', '3'])).toBe(
      'Hello Ada, you have 3 items.',
    );
    expect(formatMessage('Welcome $1', 'Ada')).toBe('Welcome Ada');
  });

  it('does not re-substitute placeholders inside replacement values', () => {
    expect(formatMessage('$1 $2', ['$2', 'b'])).toBe('$2 b');
    expect(formatMessage('$$1 $1', ['x'])).toBe('$1 x');
    expect(formatMessage('$10 $1', ['x'])).toBe('x0 x');
    expect(formatMessage('$2', ['x'])).toBe('$2');
  });

  it('substitutes every supported placeholder once', () => {
    const values = Array.from({ length: 9 }, (_, index) => String(index + 1));

    expect(formatMessage('$1$2$3$4$5$6$7$8$9', values)).toBe('123456789');
  });

  it('falls back to message keys for missing messages', () => {
    const messages: Record<string, string> = {
      greeting: 'Hello $1',
    };
    const helper = createI18nHelper({
      getMessage(name, substitutions) {
        const message = messages[name] ?? '';

        return typeof substitutions === 'undefined'
          ? message
          : formatMessage(message, substitutions);
      },
      getUILanguage: () => 'en-US',
    });

    expect(helper.t('greeting', 'Ada')).toBe('Hello Ada');
    expect(helper.t('missing')).toBe('missing');
    expect(helper.raw('missing')).toBe('');
    expect(helper.locale).toBe('en-US');
  });

  it('can disable key fallbacks', () => {
    const helper = createI18nHelper(
      {
        getMessage: () => '',
        getUILanguage: () => 'fr',
      },
      { fallbackToKey: false },
    );

    expect(helper.t('missing')).toBe('');
  });

  it('resolves the global i18n namespace through the shared adapter', () => {
    const scope = globalThis as Record<string, unknown>;
    const previous = scope.chrome;
    clearAdapterCache();
    scope.chrome = {
      runtime: { id: 'test-extension' },
      i18n: {
        getMessage: (name: string) => (name === 'hello' ? 'Hello' : ''),
        getUILanguage: () => 'en-US',
      },
    };

    try {
      const helper = createI18nHelper();
      expect(helper.t('hello')).toBe('Hello');
      expect(helper.locale).toBe('en-US');
    } finally {
      if (previous === undefined) {
        delete scope.chrome;
      } else {
        scope.chrome = previous;
      }
      clearAdapterCache();
    }
  });
});
