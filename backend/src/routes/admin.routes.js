const express = require("express");
const adminController = require("../controllers/admin.controller");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth, requireRole("admin"));

router.get("/overview", adminController.getOverview);
router.get("/students", adminController.getStudents);
router.patch("/students/:userId", adminController.updateStudentStatus);

router.get("/systems", adminController.getSystems);
router.patch("/systems/:slug", adminController.updateSystem);

router.get("/structures", adminController.getStructures);
router.post("/structures", adminController.createStructure);
router.patch("/structures/:structureId", adminController.updateStructure);

router.get("/content", adminController.getContent);
router.post("/quizzes", adminController.createQuizQuestion);
router.post("/flashcards", adminController.createFlashcard);
router.post("/resources/upload", adminController.uploadResource);

router.get("/audit-logs", adminController.getAuditLogs);

module.exports = router;
