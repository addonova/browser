import type { BrowserAdapter } from '../../adapters/types.ts';
import type { IPHandlingPolicy, PrivacyApi } from '../../types/privacy.ts';
import type { ChromeSetting } from '../../types/types.ts';
import { createChromeSetting } from '../chrome-setting.ts';

export type PrivacySettings = Pick<
  PrivacyApi,
  'network' | 'services' | 'websites'
>;

export function createPrivacySettings(
  adapter: BrowserAdapter,
): PrivacySettings {
  const setting = <T>(...rest: string[]): ChromeSetting<T> =>
    createChromeSetting<T>(adapter, ['privacy', ...rest]);

  return {
    network: {
      networkPredictionEnabled: setting<boolean>(
        'network',
        'networkPredictionEnabled',
      ),
      webRTCIPHandlingPolicy: setting<IPHandlingPolicy>(
        'network',
        'webRTCIPHandlingPolicy',
      ),
    },
    services: {
      alternateErrorPagesEnabled: setting<boolean>(
        'services',
        'alternateErrorPagesEnabled',
      ),
      autofillAddressEnabled: setting<boolean>(
        'services',
        'autofillAddressEnabled',
      ),
      autofillCreditCardEnabled: setting<boolean>(
        'services',
        'autofillCreditCardEnabled',
      ),
      autofillEnabled: setting<boolean>('services', 'autofillEnabled'),
      passwordSavingEnabled: setting<boolean>(
        'services',
        'passwordSavingEnabled',
      ),
      safeBrowsingEnabled: setting<boolean>('services', 'safeBrowsingEnabled'),
      safeBrowsingExtendedReportingEnabled: setting<boolean>(
        'services',
        'safeBrowsingExtendedReportingEnabled',
      ),
      searchSuggestEnabled: setting<boolean>(
        'services',
        'searchSuggestEnabled',
      ),
      spellingServiceEnabled: setting<boolean>(
        'services',
        'spellingServiceEnabled',
      ),
      translationServiceEnabled: setting<boolean>(
        'services',
        'translationServiceEnabled',
      ),
    },
    websites: {
      adMeasurementEnabled: setting<boolean>(
        'websites',
        'adMeasurementEnabled',
      ),
      doNotTrackEnabled: setting<boolean>('websites', 'doNotTrackEnabled'),
      fledgeEnabled: setting<boolean>('websites', 'fledgeEnabled'),
      hyperlinkAuditingEnabled: setting<boolean>(
        'websites',
        'hyperlinkAuditingEnabled',
      ),
      protectedContentEnabled: setting<boolean>(
        'websites',
        'protectedContentEnabled',
      ),
      referrersEnabled: setting<boolean>('websites', 'referrersEnabled'),
      thirdPartyCookiesAllowed: setting<boolean>(
        'websites',
        'thirdPartyCookiesAllowed',
      ),
      topicsEnabled: setting<boolean>('websites', 'topicsEnabled'),
    },
  };
}
