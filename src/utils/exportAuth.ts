import { timingSafeEqual } from 'node:crypto';

export function isExportAuthorized(secret: string | undefined, authorization: string | string[] | undefined): boolean {
  if (typeof secret !== 'string' || secret.length < 32 || typeof authorization !== 'string') return false;
  const expected = Buffer.from(secret);
  const supplied = Buffer.from(authorization);
  return expected.length === supplied.length && timingSafeEqual(expected, supplied);
}
