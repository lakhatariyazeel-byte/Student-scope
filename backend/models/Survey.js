
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true
    },
    questionType: {
        type: String,
        required: true
    },
    options: {
        type: [String],
        default: []
    },
    required: {
        type: Boolean,
        default: true
    }
});

const surveySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    category: {
        type: String
    },
    publicLink: {
        type: String,
        unique: true
    },
    status: {
        type: String,
        enum: ["draft", "published", "closed"],
        default: "draft"
    },
    questions: [questionSchema]
}, {
    timestamps: true
});

module.exports = mongoose.model("Survey", surveySchema);