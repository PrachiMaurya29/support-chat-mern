// This is the main entry point of our backend server

// Load environment variables from .env file
require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");
const socketHandler = require("./socket/socketHandler");

// Connect to MongoDB
connectDB();

// Create the express app
const app = express();

// Middleware
app.use(cors()); // allows our frontend (different port) to talk to backend
app.use(express.json()); // allows us to read JSON data sent in requests

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// Simple test route to check if server is running
app.get("/", (req, res) => {
  res.send("Support Chat API is running...");
});

// Create an HTTP server from our express app
// We need this because Socket.IO needs to attach to the raw HTTP server
const server = http.createServer(app);

// Create a Socket.IO server and attach it to our HTTP server
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173", // allow frontend to connect
    methods: ["GET", "POST"],
  },
});

// Set up all our socket event listeners
socketHandler(io);

// Start the server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
