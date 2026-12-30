function createRateLimiter({ windowMs = 60_000, maxRequests = 20 } = {}) {
  const hits = new Map();

  return function rateLimitMiddleware(request, response, next) {
    const now = Date.now();
    const key =
      request.ip ||
      request.headers["x-forwarded-for"] ||
      request.socket?.remoteAddress ||
      "unknown";

    const entry = hits.get(key);
    if (!entry || now > entry.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (entry.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      response.set("Retry-After", String(retryAfterSec));
      return response.status(429).json({
        error: "Rate limit exceeded for AI Tutor. Please wait before sending more requests.",
        retryAfterSeconds: retryAfterSec,
      });
    }

    entry.count += 1;
    return next();
  };
}

module.exports = { createRateLimiter };
