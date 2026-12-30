const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/Authmiddleware");

const {
    createSurvey,
    getAllSurveys,
    getSurveyById,
    updateSurvey,
    deleteSurvey,
    getPublicSurvey
} = require("../controllers/SurveyController");

// Public route
router.get("/public/:token", getPublicSurvey);

// Protected routes
router.post("/", authMiddleware, createSurvey);
router.get("/", authMiddleware, getAllSurveys);
router.get("/:id", authMiddleware, getSurveyById);
router.put("/:id", authMiddleware, updateSurvey);
router.delete("/:id", authMiddleware, deleteSurvey);

module.exports = router;