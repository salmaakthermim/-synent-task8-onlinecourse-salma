import https from 'https';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts = null;
let certsExpiresAt = 0;

const fetchGooglePublicCerts = () =>
  new Promise((resolve, reject) => {
    if (cachedCerts && Date.now() < certsExpiresAt) {
      return resolve(cachedCerts);
    }

    https
      .get(GOOGLE_CERTS_URL, (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            const cacheControl = res.headers['cache-control'] || '';
            const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
            const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
            cachedCerts = parsed;
            certsExpiresAt = Date.now() + maxAgeSec * 1000;
            resolve(parsed);
          } catch (err) {
            reject(err);
          }
        });
      })
      .on('error', reject);
  });

/**
 * Cryptographically verify a Firebase Auth ID Token against Google's public x509 certificates.
 */
export const verifyFirebaseIdToken = async (idToken) => {
  const decodedComplete = jwt.decode(idToken, { complete: true });
  if (!decodedComplete || !decodedComplete.header?.kid) {
    throw new AppError('Invalid Firebase ID token format.', 401);
  }

  const certs = await fetchGooglePublicCerts();
  const cert = certs[decodedComplete.header.kid];
  if (!cert) {
    throw new AppError('Unable to find matching Firebase signing certificate.', 401);
  }

  const projectId = env.firebaseProjectId;
  const payload = jwt.verify(idToken, cert, {
    algorithms: ['RS256'],
    audience: projectId,
    issuer: `https://securetoken.google.com/${projectId}`
  });

  if (!payload.sub || !payload.email) {
    throw new AppError('Firebase token does not include a valid user identity and email.', 401);
  }

  return {
    uid: payload.sub,
    email: payload.email.toLowerCase(),
    name: payload.name || payload.email.split('@')[0],
    avatar: payload.picture || '',
    emailVerified: Boolean(payload.email_verified)
  };
};
