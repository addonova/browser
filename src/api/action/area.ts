import type { BrowserAdapter } from '../../adapters/types.ts';
import { isManifestVersion } from '../../shared/capabilities.ts';
import type { ActionArea } from '../../types/action.ts';
import { isCapabilityAvailable, unsupportedApiError } from '../helpers.ts';

export function resolveActionArea(
  adapter: BrowserAdapter,
): ActionArea | null {
  const useMv2 =
    typeof __ADDONOVA_MANIFEST_VERSION__ === 'undefined'
      ? isManifestVersion(adapter.manifestVersion) &&
        adapter.manifestVersion === 2
      : __ADDONOVA_MANIFEST_VERSION__ === 2;
  const candidates = useMv2
    ? (['browserAction', 'action', 'pageAction'] as const)
    : (['action'] as const);

  for (const area of candidates) {
    if (isCapabilityAvailable(adapter, [area])) {
      return area;
    }
  }

  return null;
}

export function requireActionArea(adapter: BrowserAdapter): ActionArea {
  const area = resolveActionArea(adapter);

  if (area === null) {
    throw unsupportedApiError('action');
  }

  return area;
}
