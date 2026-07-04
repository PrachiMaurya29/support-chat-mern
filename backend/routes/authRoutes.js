// This file defines the URL routes related to authentication

const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");

// POST /api/auth/register -> creates a new user
router.post("/register", registerUser);

// POST /api/auth/login -> logs in an existing user
router.post("/login", loginUser);

module.exports = router;
