require("dotenv").config();

const mongoose = require("mongoose");
const Response = require("../models/Response");
const connectDB = require("../config/db");

const seedResponses = async () => {
    try {
        await connectDB();

        const responses = [
            {
                _id: new mongoose.Types.ObjectId(
                    "676a30000000000000000001"
                ),

                surveyId: new mongoose.Types.ObjectId(
                    "676a20000000000000000001"
                ),

                answers: [
                    {
                        questionId: "Q1",
                        questionText: "What is your name?",
                        answer: "Amit Shah"
                    },
                    {
                        questionId: "Q2",
                        questionText: "How satisfied are you with our service?",
                        answer: "Excellent"
                    },
                    {
                        questionId: "Q3",
                        questionText: "Which services have you used?",
                        answer: [
                            "Web Development",
                            "Mobile App"
                        ]
                    },
                    {
                        questionId: "Q4",
                        questionText: "Any suggestions?",
                        answer: "Excellent service and support."
                    }
                ],

                submittedAt: new Date(
                    "2026-12-25T11:00:00.000Z"
                )
            }
        ];

        for (const response of responses) {
            await Response.findOneAndUpdate(
                { _id: response._id },
                { $setOnInsert: response },
                {
                    upsert: true,
                    new: true
                }
            );

            console.log("Response created/checked successfully");
        }

        console.log("Response Seeder Completed Successfully");

        process.exit(0);

    } catch (error) {
        console.log("Seeder Error:", error);
        process.exit(1);
    }
};

seedResponses();