
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
connectDB();

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to SkillSphere Backend API");
});

// Test Route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "SkillSphere API is working!"
    });
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
