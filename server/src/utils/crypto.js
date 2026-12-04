import crypto from 'crypto';

/**
 * Generate a URL-safe random token and its SHA-256 hash for safe DB storage.
 */
export const createOneTimeToken = (bytes = 32) => {
  const rawToken = crypto.randomBytes(bytes).toString('hex');
  const tokenHash = hashToken(rawToken);
  return { rawToken, tokenHash };
};

export const hashToken = (rawToken) => {
  return crypto.createHash('sha256').update(String(rawToken)).digest('hex');
};

/**
 * Compute HMAC-SHA256 hex digest using timing-safe comparison helper.
 */
export const createHmacSignature = (payload, secret) => {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
};

export const verifyHmacSignature = (payload, signature, secret) => {
  if (!payload || !signature || !secret) return false;
  const expected = createHmacSignature(payload, secret);
  const sigBuf = Buffer.from(String(signature), 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
};
