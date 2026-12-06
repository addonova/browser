export type ExtensionApi = 'chrome' | 'browser';

export interface BracketReference {
  readonly api: ExtensionApi;
  readonly namespace: string;
}

export interface CodeScan {
  readonly chrome: ReadonlySet<string>;
  readonly browser: ReadonlySet<string>;
  readonly bracket: readonly BracketReference[];
  readonly strings: ReadonlySet<string>;
}

export interface MaskedSource {
  readonly masked: string;
  readonly strings: readonly string[];
}

const REGEX_PREFIX_CHARS = new Set([
  '(',
  '{',
  '[',
  ',',
  ';',
  ':',
  '=',
  '!',
  '?',
  '&',
  '|',
  '+',
  '-',
  '*',
  '%',
  '^',
  '~',
  '<',
  '>',
]);

const REGEX_PREFIX_WORDS = new Set([
  'return',
  'typeof',
  'case',
  'in',
  'of',
  'void',
  'delete',
  'instanceof',
  'new',
  'do',
  'else',
  'yield',
  'await',
]);

const WORD_CHAR = /[A-Za-z0-9_$]/;

const DOT_REFERENCE = /\b(chrome|browser)\s*\.\s*([A-Za-z_$][\w$]*)/g;
const BRACKET_REFERENCE =
  /\b(chrome|browser)\s*\[\s*(['"])([A-Za-z_$][\w$]*)\2\s*\]/g;

function blank(character: string): string {
  return character === '\n' || character === '\r' ? character : ' ';
}

function isRegexStart(significant: string, word: string): boolean {
  return (
    significant === '' ||
    REGEX_PREFIX_CHARS.has(significant) ||
    REGEX_PREFIX_WORDS.has(word)
  );
}

export function maskNonCode(source: string): MaskedSource {
  const masked: string[] = [];
  const strings: string[] = [];
  let index = 0;
  let mode: 'code' | 'template' = 'code';
  let braceDepth = 0;
  const returnDepths: number[] = [];
  let significant = '';
  let word = '';
  let inWord = false;
  let templateBuffer = '';

  const emit = (character: string): void => {
    masked.push(character);

    if (WORD_CHAR.test(character)) {
      word = inWord ? word + character : character;
      inWord = true;
      significant = character;
      return;
    }

    inWord = false;

    if (character !== ' ' && character !== '\t') {
      significant = character;
    }
  };

  while (index < source.length) {
    const character = source[index] as string;
    const next = source[index + 1];

    if (mode === 'template') {
      if (character === '\\') {
        templateBuffer += character;
        masked.push(' ');
        index += 1;

        if (index < source.length) {
          templateBuffer += source[index] as string;
          masked.push(blank(source[index] as string));
          index += 1;
        }

        continue;
      }

      if (character === '`') {
        if (templateBuffer.length > 0) {
          strings.push(templateBuffer);
          templateBuffer = '';
        }

        masked.push(' ');
        index += 1;
        mode = 'code';
        significant = '`';
        word = '';
        inWord = false;
        continue;
      }

      if (character === '$' && next === '{') {
        if (templateBuffer.length > 0) {
          strings.push(templateBuffer);
          templateBuffer = '';
        }

        masked.push(' ', ' ');
        returnDepths.push(braceDepth);
        braceDepth = 0;
        mode = 'code';
        index += 2;
        significant = '{';
        word = '';
        inWord = false;
        continue;
      }

      templateBuffer += character;
      masked.push(blank(character));
      index += 1;
      continue;
    }

    if (character === '/' && next === '/') {
      while (index < source.length && source[index] !== '\n') {
        masked.push(' ');
        index += 1;
      }
      continue;
    }

    if (character === '/' && next === '*') {
      masked.push(' ', ' ');
      index += 2;

      while (index < source.length) {
        if (source[index] === '*' && source[index + 1] === '/') {
          masked.push(' ', ' ');
          index += 2;
          break;
        }

        masked.push(blank(source[index] as string));
        index += 1;
      }
      continue;
    }

    if (character === "'" || character === '"') {
      const quote = character;
      let buffer = '';
      masked.push(' ');
      index += 1;

      while (index < source.length) {
        const current = source[index] as string;

        if (current === '\\') {
          buffer += current;
          masked.push(' ');
          index += 1;

          if (index < source.length) {
            buffer += source[index] as string;
            masked.push(blank(source[index] as string));
            index += 1;
          }
          continue;
        }

        if (current === quote) {
          masked.push(' ');
          index += 1;
          break;
        }

        if (current === '\n') {
          break;
        }

        buffer += current;
        masked.push(' ');
        index += 1;
      }

      if (buffer.length > 0) {
        strings.push(buffer);
      }
      continue;
    }

    if (character === '`') {
      masked.push(' ');
      index += 1;
      mode = 'template';
      templateBuffer = '';
      inWord = false;
      continue;
    }

    if (character === '/' && isRegexStart(significant, word)) {
      masked.push(' ');
      index += 1;
      let inClass = false;

      while (index < source.length) {
        const current = source[index] as string;

        if (current === '\\') {
          masked.push(' ');
          index += 1;

          if (index < source.length) {
            masked.push(blank(source[index] as string));
            index += 1;
          }
          continue;
        }

        if (current === '[') {
          inClass = true;
          masked.push(' ');
          index += 1;
          continue;
        }

        if (current === ']') {
          inClass = false;
          masked.push(' ');
          index += 1;
          continue;
        }

        if (current === '/' && !inClass) {
          masked.push(' ');
          index += 1;
          break;
        }

        if (current === '\n') {
          break;
        }

        masked.push(' ');
        index += 1;
      }

      while (index < source.length && /[a-z]/i.test(source[index] as string)) {
        masked.push(' ');
        index += 1;
      }
      continue;
    }

    if (character === '}' && braceDepth === 0 && returnDepths.length > 0) {
      masked.push(' ');
      braceDepth = returnDepths.pop() as number;
      mode = 'template';
      index += 1;
      inWord = false;
      continue;
    }

    if (character === '{') {
      braceDepth += 1;
    } else if (character === '}' && braceDepth > 0) {
      braceDepth -= 1;
    }

    emit(character);
    index += 1;
  }

  if (templateBuffer.length > 0) {
    strings.push(templateBuffer);
  }

  return { masked: masked.join(''), strings };
}

export function scanNamespaces(
  code: string | readonly string[],
): CodeScan {
  const source = typeof code === 'string' ? code : code.join('\n');
  const { masked, strings } = maskNonCode(source);
  const chrome = new Set<string>();
  const browser = new Set<string>();
  const bracket: BracketReference[] = [];

  for (const match of masked.matchAll(DOT_REFERENCE)) {
    const api = match[1] as ExtensionApi;
    const namespace = match[2];

    if (namespace === undefined) {
      continue;
    }

    (api === 'chrome' ? chrome : browser).add(namespace);
  }

  for (const match of source.matchAll(BRACKET_REFERENCE)) {
    const start = match.index;
    const api = match[1] as ExtensionApi;
    const namespace = match[3];

    if (
      start === undefined ||
      namespace === undefined ||
      !masked.startsWith(api, start)
    ) {
      continue;
    }

    bracket.push({ api, namespace });
  }

  return {
    chrome,
    browser,
    bracket,
    strings: new Set(strings),
  };
}

