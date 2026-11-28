
const express = require("express");
const router = express.Router();
const {
    registerStudent,
    loginStudent,
    getProfile,
    forgotPassword,
    resetPassword,
    changePassword
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get("/profile", authMiddleware, getProfile);

// Forgot Password
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.put("/change-password", authMiddleware, changePassword);
module.exports = router;
