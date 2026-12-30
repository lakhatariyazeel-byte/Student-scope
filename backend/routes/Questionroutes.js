const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/Authmiddleware");

const {
    addQuestion,
    updateQuestion,
    deleteQuestion
} = require("../controllers/questionController");

router.use(authMiddleware);

router.post("/:surveyId", addQuestion);

router.put("/:surveyId/:questionId", updateQuestion);

router.delete("/:surveyId/:questionId", deleteQuestion);

module.exports = router;