const fs = require("fs");
const path = require("path");

const generateReport = async (survey, responses) => {

    const folder = path.join(__dirname, "../uploads/reports");

    fs.mkdirSync(folder, { recursive: true });

    const rows = [
        ["Response ID", "Survey Title", "Question", "Answer", "Submitted At"]
    ];

    responses.forEach(response => {
        response.answers.forEach(answer => {
            const value = Array.isArray(answer.answer)
                ? answer.answer.join(", ")
                : String(answer.answer ?? "");

            rows.push([
                response._id,
                survey.title,
                answer.questionText,
                value,
                response.submittedAt.toISOString()
            ]);
        });
    });

    const escapeCSV = value =>
        `"${String(value).replace(/"/g, '""')}"`;

    const csv = rows
        .map(row => row.map(escapeCSV).join(","))
        .join("\n");

    const filePath = path.join(
        folder,
        `report-${survey._id}-${Date.now()}.csv`
    );

    fs.writeFileSync(filePath, "\uFEFF" + csv);

    return filePath;
};

module.exports = generateReport;