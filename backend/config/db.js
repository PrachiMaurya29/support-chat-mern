// This file handles connecting our backend to MongoDB using Mongoose

const mongoose = require("mongoose");

// This function connects to MongoDB using the URI stored in the .env file
const connectDB = async () => {
  try {
    // mongoose.connect returns a promise, so we use await
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    // If connection fails, log the error and stop the server
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
