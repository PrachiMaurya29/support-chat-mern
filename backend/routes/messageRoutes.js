// This file defines the URL routes related to chat messages

const express = require("express");
const router = express.Router();
const { getMessages, createMessage } = require("../controllers/messageController");
const protect = require("../middleware/authMiddleware");

// GET /api/messages -> get all messages (must be logged in)
router.get("/", protect, getMessages);

// POST /api/messages -> save a new message (must be logged in)
router.post("/", protect, createMessage);

module.exports = router;
