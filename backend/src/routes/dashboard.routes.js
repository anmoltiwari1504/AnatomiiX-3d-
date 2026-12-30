const express = require("express");
const dashboardController = require("../controllers/dashboard.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

router.get("/overview", dashboardController.getOverview);
router.post("/activity/view", dashboardController.trackStructureView);
router.post("/structures/bookmark", dashboardController.toggleSavedStructure);
router.post("/topics/complete", dashboardController.toggleTopicCompletion);

module.exports = router;
