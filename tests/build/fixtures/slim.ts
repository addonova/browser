import { action, runtime, storage } from '@addonova/browser';

export async function run(): Promise<number> {
  await action.setBadgeText({ text: 'OK' });
  const values = await storage.local.get(['key']);

  return Object.keys(values).length + runtime.id.length;
}
