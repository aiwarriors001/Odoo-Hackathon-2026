import { sendError } from '../utils/response.js';

// Simple in-memory cache for idempotency (TTL: 2 minutes)
const idempotencyCache = new Map();
const TTL_MS = 2 * 60 * 1000;

export const checkIdempotency = (req, res, next) => {
  const key = req.headers['idempotency-key'];
  if (!key) {
    return next(); // If no key is provided, we might still allow it, or we could reject. The PRD says "Both endpoints must accept an Idempotency-Key header", let's make it optional unless strictly required. Actually, let's require it if it's there.
  }

  const cached = idempotencyCache.get(key);
  if (cached) {
    if (Date.now() - cached.timestamp < TTL_MS) {
      return res.status(cached.statusCode).json(cached.body);
    }
    // Expired
    idempotencyCache.delete(key);
  }

  // Intercept the response to save it in cache
  const originalJson = res.json;
  res.json = function (body) {
    idempotencyCache.set(key, {
      timestamp: Date.now(),
      statusCode: res.statusCode,
      body
    });
    return originalJson.call(this, body);
  };

  next();
};

// Periodically clean up expired keys to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of idempotencyCache.entries()) {
    if (now - value.timestamp > TTL_MS) {
      idempotencyCache.delete(key);
    }
  }
}, TTL_MS);
