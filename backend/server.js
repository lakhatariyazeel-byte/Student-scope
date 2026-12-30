

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/Errormiddleware");

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", require("./routes/Authroutes"));

app.use("/api/admin", require("./routes/Adminroutes"));

app.use("/api/users", require("./routes/Userroutes"));

app.use("/api/surveys", require("./routes/Surveyroutes"));

app.use("/api/questions", require("./routes/Questionroutes"));

app.use("/api/responses", require("./routes/Responseroutes"));

app.use("/api/reports", require("./routes/Reportroutes"));

// Home Route
app.get("/", (req, res) => {
    res.send("Student Scope Backend Running Successfully");
});

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        message: "API Route Not Found"
    });
});

// Error Middleware
app.use(errorMiddleware);

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});