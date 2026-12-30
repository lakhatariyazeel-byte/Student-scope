const crypto = require("crypto");

const generateSurveyToken = () => {
    return crypto.randomBytes(12).toString("hex");
};

module.exports = generateSurveyToken;