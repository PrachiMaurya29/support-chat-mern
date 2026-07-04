// This file defines the structure of a Message document in MongoDB

const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      required: true, // name of the person who sent the message
    },
    senderRole: {
      type: String,
      enum: ["customer", "agent"], // tells us if a customer or agent sent it
      required: true,
    },
    message: {
      type: String,
      required: true, // the actual text of the message
    },
    timestamp: {
      type: Date,
      default: Date.now, // automatically set to current time when created
    },
  },
  {
    timestamps: true,
  }
);

// This creates a "messages" collection in MongoDB
module.exports = mongoose.model("Message", messageSchema);
