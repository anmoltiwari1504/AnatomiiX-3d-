const { verifyToken } = require("../utils/auth");

function requireAuth(request, response, next) {
  const authHeader = request.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  const payload = verifyToken(token);
  if (!payload || !payload.sub) {
    return response.status(401).json({ error: "Authentication required." });
  }

  request.user = {
    userId: payload.sub,
    email: payload.email,
    role: payload.role || "student",
    name: payload.name,
  };
  return next();
}

function requireRole(...allowedRoles) {
  return function roleMiddleware(request, response, next) {
    if (!request.user) {
      return response.status(401).json({ error: "Authentication required." });
    }
    if (!allowedRoles.includes(request.user.role)) {
      return response.status(403).json({ error: "Insufficient permissions." });
    }
    return next();
  };
}

module.exports = {
  requireAuth,
  requireRole,
};
