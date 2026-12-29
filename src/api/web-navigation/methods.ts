import type { BrowserAdapter } from '../../adapters/types.ts';
import type {
  Frame,
  GetAllFramesDetails,
  GetFrameDetails,
  GetFrameResult,
  WebNavigationApi,
} from '../../types/web-navigation.ts';
import { callAsync } from '../helpers.ts';

export type WebNavigationMethods = Pick<
  WebNavigationApi,
  'getAllFrames' | 'getFrame'
>;

export function createWebNavigationMethods(
  adapter: BrowserAdapter,
): WebNavigationMethods {
  return {
    getAllFrames(
      details: GetAllFramesDetails,
    ): Promise<Frame[] | null | undefined> {
      return callAsync<Frame[] | null | undefined>(
        adapter,
        ['webNavigation', 'getAllFrames'],
        details,
      );
    },
    getFrame(
      details: GetFrameDetails,
    ): Promise<GetFrameResult | null | undefined> {
      return callAsync<GetFrameResult | null | undefined>(
        adapter,
        ['webNavigation', 'getFrame'],
        details,
      );
    },
  };
}
