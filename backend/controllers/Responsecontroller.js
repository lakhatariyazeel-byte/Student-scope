const Response = require("../models/Response");
const Survey = require("../models/Survey");

// Create Response
exports.createResponse = async (req, res) => {
    try {
        const { surveyId, answers } = req.body;

        const survey = await Survey.findById(surveyId);

        if (!survey || survey.status !== "published") {
            return res.status(404).json({
                message: "Published survey not found"
            });
        }

        if (!Array.isArray(answers) || answers.length === 0) {
            return res.status(400).json({
                message: "Answers are required"
            });
        }

        for (const question of survey.questions) {
            if (question.required) {
                const submitted = answers.find(
                    a => a.questionId === question.questionId
                );

                if (
                    !submitted ||
                    submitted.answer === "" ||
                    submitted.answer === undefined ||
                    (Array.isArray(submitted.answer) &&
                     submitted.answer.length === 0)
                ) {
                    return res.status(400).json({
                        message: `Answer required for ${question.questionText}`
                    });
                }
            }
        }

        const responseAnswers = answers.map(answer => {
            const question = survey.questions.find(
                q => q.questionId === answer.questionId
            );

            if (!question) {
                throw new Error("Invalid question ID");
            }

            return {
                questionId: question.questionId,
                questionText: question.questionText,
                answer: answer.answer
            };
        });

        const response = await Response.create({
            surveyId,
            answers: responseAnswers
        });

        res.status(201).json({
            message: "Response submitted successfully",
            response
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// Get All Responses - Admin
exports.getAllResponses = async (req, res) => {
    try {
        const responses = await Response.find()
            .populate("surveyId", "title category");

        res.status(200).json({
            totalResponses: responses.length,
            responses
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get Response By ID
exports.getResponseById = async (req, res) => {
    try {
        const response = await Response.findById(req.params.id)
            .populate("surveyId", "title category");

        if (!response) {
            return res.status(404).json({
                message: "Response not found"
            });
        }

        res.status(200).json({ response });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get Responses By Survey
exports.getResponsesBySurvey = async (req, res) => {
    try {
        const survey = await Survey.findById(req.params.surveyId);

        if (!survey) {
            return res.status(404).json({
                message: "Survey not found"
            });
        }

        if (
            req.user.role !== "superadmin" &&
            survey.userId.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const responses = await Response.find({
            surveyId: req.params.surveyId
        });

        res.status(200).json({
            totalResponses: responses.length,
            responses
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Delete Response - Admin
exports.deleteResponse = async (req, res) => {
    try {
        const response = await Response.findByIdAndDelete(req.params.id);

        if (!response) {
            return res.status(404).json({
                message: "Response not found"
            });
        }

        res.status(200).json({
            message: "Response deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};