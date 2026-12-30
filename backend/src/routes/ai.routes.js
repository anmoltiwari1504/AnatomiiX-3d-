const express = require("express");
const aiController = require("../controllers/ai.controller");
const { createRateLimiter } = require("../middleware/rateLimit.middleware");

const router = express.Router();

const aiRateLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 20,
});

router.post("/chat", aiRateLimiter, aiController.chat);
router.get("/conversations/:sessionId", aiController.getConversation);
router.get("/usage/:sessionId", aiController.getUsage);

module.exports = router;
