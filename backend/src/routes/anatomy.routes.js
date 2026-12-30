const express = require("express");
const anatomyController = require("../controllers/anatomy.controller");

const router = express.Router();

router.get("/systems", anatomyController.getSystems);
router.get("/systems/:slug", anatomyController.getSystemBySlug);
router.get("/structures", anatomyController.getStructures);
router.get("/structures/:structureId", anatomyController.getStructureById);

module.exports = router;
