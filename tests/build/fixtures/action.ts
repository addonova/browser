import { action } from '@addonova/browser';

export async function run(): Promise<string | null> {
  await action.setBadgeText({ text: 'ON' });
  return action.area;
}
