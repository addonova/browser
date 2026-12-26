import type { BrowserAdapter } from '../../adapters/types.ts';
import type { GetSelfResult, ManagementApi } from '../../types/management.ts';
import { callAsync } from '../helpers.ts';

export function createManagementApi(adapter: BrowserAdapter): ManagementApi {
  return {
    getSelf(): Promise<GetSelfResult> {
      return callAsync<GetSelfResult>(adapter, ['management', 'getSelf']);
    },
  };
}

export type { GetSelfResult, ManagementApi } from '../../types/management.ts';
