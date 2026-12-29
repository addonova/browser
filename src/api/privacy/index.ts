import type { BrowserAdapter } from '../../adapters/types.ts';
import type { PrivacyApi } from '../../types/privacy.ts';
import { composeApi } from '../helpers.ts';
import { withPrivacyNativeNamespace } from '../native-namespaces.ts';
import { createPrivacySettings } from './settings.ts';

export function createPrivacyApi(adapter: BrowserAdapter): PrivacyApi {
  const nativeAdapter = withPrivacyNativeNamespace(adapter);

  return composeApi(createPrivacySettings(nativeAdapter));
}

export { createPrivacySettings } from './settings.ts';

export type {
  AutofillBlockedType,
  IPHandlingPolicy,
  PrivacyApi,
  PrivacyNetworkSettings,
  PrivacyServicesSettings,
  PrivacyWebsitesSettings,
} from '../../types/privacy.ts';
