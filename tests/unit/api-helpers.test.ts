import { describe, expect, it } from '@guchho/test';

import type { BrowserAdapter } from '../../src/adapters/types.ts';
import {
  composeApi,
  defineConstantGetters,
  defineEventGetters,
} from '../../src/api/helpers.ts';
import { BrowserApiError } from '../../src/shared/errors.ts';
import type { BrowserEvent } from '../../src/shared/events.ts';
import { readPath } from '../../src/shared/objects.ts';
import { createEvent } from '../helpers/fakes.ts';

interface TestEventsApi {
  onChanged: BrowserEvent;
  onRemoved: BrowserEvent;
}

function createAdapter(api: Record<string, unknown>): BrowserAdapter {
  const supports = (query: {
    namespace: string;
    method?: string;
  }): boolean =>
    query.method === undefined
      ? query.namespace in api
      : readPath(api, query.namespace, query.method) !== undefined;

  return {
    target: 'chrome',
    engine: 'chromium',
    manifestVersion: 3,
    callbackBased: true,
    api,
    namespace<T = unknown>(name: string): T | undefined {
      return api[name] as T | undefined;
    },
    supports,
    availability(query) {
      return {
        namespace: query.namespace,
        ...(query.method === undefined ? {} : { method: query.method }),
        available: supports(query),
      };
    },
  };
}

describe('API composition helpers', () => {
  it('composeApi preserves getters and evaluates them lazily', () => {
    let reads = 0;
    const first = {
      get value(): string {
        reads += 1;
        return 'first';
      },
      ping(): string {
        return 'pong';
      },
    };
    const second = {
      get value(): string {
        reads += 1;
        return 'second';
      },
      extra: 42,
    };

    const composed = composeApi(first, second);
    const descriptor = Object.getOwnPropertyDescriptor(composed, 'value');

    expect(reads).toBe(0);
    expect(descriptor?.get).toBe(
      Object.getOwnPropertyDescriptor(second, 'value')?.get,
    );
    expect(descriptor?.enumerable).toBe(true);
    expect(composed.value).toBe('second');
    expect(reads).toBe(1);
    expect(composed.ping()).toBe('pong');
    expect(composed.extra).toBe(42);
  });

  it('defineEventGetters resolves static event paths lazily', () => {
    const onChanged = createEvent();
    const onRemoved = createEvent();
    const api: Record<string, unknown> = {
      sample: { onChanged, onRemoved },
    };
    const adapter = createAdapter(api);

    const events = defineEventGetters<TestEventsApi, 'onChanged' | 'onRemoved'>(
      adapter,
      ['sample'],
      ['onChanged', 'onRemoved'],
    );

    expect(
      typeof Object.getOwnPropertyDescriptor(events, 'onChanged')?.get,
    ).toBe('function');
    expect(events.onChanged).toBe(onChanged);
    expect(events.onRemoved).toBe(onRemoved);
  });

  it('defineEventGetters supports dynamic paths and unavailable events', () => {
    const onClicked = createEvent();
    const api: Record<string, unknown> = {
      action: { browserAction: { onClicked } },
    };
    const adapter = createAdapter(api);

    const events = defineEventGetters<
      { onClicked: BrowserEvent; onMissing: BrowserEvent },
      'onClicked' | 'onMissing'
    >(adapter, (name) => {
      if (name === 'onClicked') return ['action', 'browserAction', 'onClicked'];
      return ['missing', 'onMissing'];
    }, ['onClicked', 'onMissing']);

    expect(events.onClicked).toBe(onClicked);
    expect(events.onMissing.hasListeners?.()).toBe(false);
    expect(() => events.onMissing.addListener(() => undefined)).toThrow(
      BrowserApiError,
    );
  });

  it('defineConstantGetters reads native constants with fallbacks lazily', () => {
    const api: Record<string, unknown> = {
      sample: { MAX: 6, ZERO: 0 },
    };
    const adapter = createAdapter(api);

    const constants = defineConstantGetters(adapter, ['sample'], {
      MAX: 5,
      ZERO: 99,
      FALLBACK: 12,
    });

    expect(
      typeof Object.getOwnPropertyDescriptor(constants, 'MAX')?.get,
    ).toBe('function');
    expect(constants.MAX).toBe(6);
    expect(constants.ZERO).toBe(0);
    expect(constants.FALLBACK).toBe(12);

    api.sample = { MAX: 8, ZERO: 1, FALLBACK: 15 };
    expect(constants.MAX).toBe(8);
    expect(constants.FALLBACK).toBe(15);
  });
});
