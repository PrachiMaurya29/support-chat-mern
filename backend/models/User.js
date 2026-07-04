// This file defines the structure (schema) of a User document in MongoDB

const mongoose = require("mongoose");

// Define what fields a User document must have
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // name is compulsory
    },
    email: {
      type: String,
      required: true,
      unique: true, // no two users can have the same email
      lowercase: true, // always store email in lowercase
    },
    password: {
      type: String,
      required: true, // this will store the HASHED password, never plain text
    },
    role: {
      type: String,
      enum: ["customer", "agent"], // role can only be one of these two values
      default: "customer",
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  }
);

// Create the User model from the schema
// Mongoose will create a collection called "users" in MongoDB
module.exports = mongoose.model("User", userSchema);
