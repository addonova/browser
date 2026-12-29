import type { BrowserAdapter } from '../../adapters/types.ts';
import { isRecord } from '../../shared/objects.ts';
import type { RuntimeApi, RuntimeLastError } from '../../types/runtime.ts';
import { requireNamespace } from '../helpers.ts';

export type RuntimeProperties = Pick<RuntimeApi, 'id' | 'lastError'>;

export function createRuntimeProperties(
  adapter: BrowserAdapter,
): RuntimeProperties {
  return {
    get id() {
      const runtime = requireNamespace<{ readonly id?: unknown }>(
        adapter,
        'runtime',
      );

      return typeof runtime.id === 'string' ? runtime.id : '';
    },
    get lastError(): RuntimeLastError | undefined {
      const runtime = requireNamespace<{ readonly lastError?: unknown }>(
        adapter,
        'runtime',
      );

      return isRecord(runtime.lastError)
        ? (runtime.lastError as RuntimeLastError)
        : undefined;
    },
  };
}
