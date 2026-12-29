import crypto from 'crypto';

export function hashPassphrase(passphrase: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passphrase.trim().toLowerCase(), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassphrase(candidate: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;

  const candidateBuf = crypto.scryptSync(candidate.trim().toLowerCase(), salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (candidateBuf.length !== storedBuf.length) return false;

  return crypto.timingSafeEqual(candidateBuf, storedBuf);
}