import { isRecord } from '../../shared/objects.ts';

export function isMessageOptions(value: unknown): boolean {
  return isRecord(value) && 'includeTlsChannelId' in value;
}

export function hasExtensionId(
  first: unknown,
  second: unknown,
  hasSecond: boolean,
): first is string {
  return (
    typeof first === 'string' &&
    hasSecond &&
    typeof second !== 'function' &&
    !isMessageOptions(second)
  );
}
