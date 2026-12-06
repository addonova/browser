import { storage } from '@addonova/browser';

export function run(): Promise<Record<string, unknown>> {
  return storage.local.get('key');
}
