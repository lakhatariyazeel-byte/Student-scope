

require("dotenv").config();

const mongoose = require("mongoose");
const Survey = require("../models/Survey");
const connectDB = require("../config/db");

const seedSurveys = async () => {
    try {
        await connectDB();

        const surveys = [
            {
                _id: new mongoose.Types.ObjectId(
                    "676a20000000000000000001"
                ),
                userId: new mongoose.Types.ObjectId(
                    "676a10000000000000000001"
                ),
                title: "Customer Satisfaction Survey",
                description: "Please share your experience with our services.",
                category: "Customer Feedback",
                publicLink: "survey/abc123xyz",
                status: "published",
                questions: [
                    {
                        questionText: "How satisfied are you with our services?",
                        questionType: "multiple-choice",
                        options: [
                            "Very Satisfied",
                            "Satisfied",
                            "Neutral",
                            "Dissatisfied"
                        ],
                        required: true
                    },
                    {
                        questionText: "Would you recommend our services?",
                        questionType: "yes-no",
                        options: ["Yes", "No"],
                        required: true
                    },
                    {
                        questionText: "Any suggestions for improvement?",
                        questionType: "text",
                        options: [],
                        required: false
                    }
                ]
            }
        ];

        for (const survey of surveys) {
            await Survey.findOneAndUpdate(
                { _id: survey._id },
                { $setOnInsert: survey },
                { upsert: true, new: true }
            );

            console.log("Survey created/checked successfully");
        }

        console.log("Survey Seeder Completed Successfully");

        process.exit(0);

    } catch (error) {
        console.log("Seeder Error:", error);
        process.exit(1);
    }
};

seedSurveys();