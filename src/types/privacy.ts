import type { ChromeSetting } from './types.ts';

export type AutofillBlockedType =
  | 'contact_info'
  | 'payments'
  | 'identity_docs'
  | 'travel'
  | 'all';

export type IPHandlingPolicy =
  | 'default'
  | 'default_public_and_private_interfaces'
  | 'default_public_interface_only'
  | 'disable_non_proxied_udp';

export interface PrivacyNetworkSettings {
  readonly networkPredictionEnabled: ChromeSetting<boolean>;
  readonly webRTCIPHandlingPolicy: ChromeSetting<IPHandlingPolicy>;
}

export interface PrivacyServicesSettings {
  readonly alternateErrorPagesEnabled: ChromeSetting<boolean>;
  readonly autofillAddressEnabled: ChromeSetting<boolean>;
  readonly autofillCreditCardEnabled: ChromeSetting<boolean>;
  readonly autofillEnabled: ChromeSetting<boolean>;
  readonly passwordSavingEnabled: ChromeSetting<boolean>;
  readonly safeBrowsingEnabled: ChromeSetting<boolean>;
  readonly safeBrowsingExtendedReportingEnabled: ChromeSetting<boolean>;
  readonly searchSuggestEnabled: ChromeSetting<boolean>;
  readonly spellingServiceEnabled: ChromeSetting<boolean>;
  readonly translationServiceEnabled: ChromeSetting<boolean>;
}

export interface PrivacyWebsitesSettings {
  readonly adMeasurementEnabled: ChromeSetting<boolean>;
  readonly doNotTrackEnabled: ChromeSetting<boolean>;
  readonly fledgeEnabled: ChromeSetting<boolean>;
  readonly hyperlinkAuditingEnabled: ChromeSetting<boolean>;
  readonly protectedContentEnabled: ChromeSetting<boolean>;
  readonly referrersEnabled: ChromeSetting<boolean>;
  readonly thirdPartyCookiesAllowed: ChromeSetting<boolean>;
  readonly topicsEnabled: ChromeSetting<boolean>;
}

export interface PrivacyApi {
  readonly network: PrivacyNetworkSettings;
  readonly services: PrivacyServicesSettings;
  readonly websites: PrivacyWebsitesSettings;
}
