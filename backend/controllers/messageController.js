// This file contains the logic for getting and saving chat messages

const Message = require("../models/Message");

// @route   GET /api/messages
// @desc    Get all previous chat messages, sorted from oldest to newest
const getMessages = async (req, res) => {
  try {
    // sort by timestamp ascending (1) so oldest messages appear first
    const messages = await Message.find().sort({ timestamp: 1 });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @route   POST /api/messages
// @desc    Save a new message to the database
// Note: Real-time delivery is handled by Socket.IO,
// this route is mainly used as a backup / for saving history
const createMessage = async (req, res) => {
  try {
    const { sender, senderRole, message } = req.body;

    if (!sender || !senderRole || !message) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const newMessage = await Message.create({
      sender,
      senderRole,
      message,
    });

    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getMessages, createMessage };
