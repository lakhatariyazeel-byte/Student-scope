const Survey = require("../models/Survey");
const generateSurveyToken = require("../utils/generateSurveyToken");

// Create Survey
exports.createSurvey = async (req, res) => {
    try {
        const survey = await Survey.create({
            userId: req.user.id,
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            publicLink: generateSurveyToken(),
            status: req.body.status || "draft",
            questions: req.body.questions || []
        });

        res.status(201).json({
            message: "Survey created successfully",
            survey
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get All Surveys
exports.getAllSurveys = async (req, res) => {
    try {
        const filter = req.user.role === "superadmin"
            ? {}
            : { userId: req.user.id };

        const surveys = await Survey.find(filter)
            .populate("userId", "name email");

        res.status(200).json({ surveys });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get Survey By ID
exports.getSurveyById = async (req, res) => {
    try {
        const survey = await Survey.findById(req.params.id);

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

        res.status(200).json({ survey });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Update Survey
exports.updateSurvey = async (req, res) => {
    try {
        const survey = await Survey.findById(req.params.id);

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

        const allowed = [
            "title",
            "description",
            "category",
            "status",
            "questions"
        ];

        allowed.forEach(field => {
            if (req.body[field] !== undefined) {
                survey[field] = req.body[field];
            }
        });

        await survey.save();

        res.status(200).json({
            message: "Survey updated successfully",
            survey
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Delete Survey
exports.deleteSurvey = async (req, res) => {
    try {
        const survey = await Survey.findById(req.params.id);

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

        await survey.deleteOne();

        res.status(200).json({
            message: "Survey deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Public Survey
exports.getPublicSurvey = async (req, res) => {
    try {
        const survey = await Survey.findOne({
            publicLink: req.params.token,
            status: "published"
        });

        if (!survey) {
            return res.status(404).json({
                message: "Survey not found or closed"
            });
        }

        res.status(200).json({ survey });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};