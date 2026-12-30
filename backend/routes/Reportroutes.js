const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/Authmiddleware");

const {
    getSurveyAnalytics,
    downloadReport
} = require("../controllers/reportController");

router.use(authMiddleware);

router.get(
    "/analytics/:surveyId",
    getSurveyAnalytics
);

router.get(
    "/download/:surveyId",
    downloadReport
);

module.exports = router;