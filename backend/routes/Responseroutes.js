const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/Authmiddleware");
const roleMiddleware = require("../middleware/Rolemiddleware");

const {
    createResponse,
    getAllResponses,
    getResponseById,
    getResponsesBySurvey,
    deleteResponse
} = require("../controllers/Responsecontroller");

// Public survey response submission
router.post("/", createResponse);

// Admin response management
router.get(
    "/",
    authMiddleware,
    roleMiddleware("superadmin"),
    getAllResponses
);

router.get(
    "/survey/:surveyId",
    authMiddleware,
    getResponsesBySurvey
);

router.get(
    "/:id",
    authMiddleware,
    getResponseById
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("superadmin"),
    deleteResponse
);

module.exports = router;