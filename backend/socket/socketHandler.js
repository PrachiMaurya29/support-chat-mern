// This file contains all the real-time Socket.IO logic

const Message = require("../models/Message");

// This function is called once from server.js and receives the "io" instance
const socketHandler = (io) => {
  // This runs every time a new client (browser) connects
  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    // Listen for a "sendMessage" event coming from the client
    socket.on("sendMessage", async (data) => {
      try {
        // data should contain: sender, senderRole, message
        const { sender, senderRole, message } = data;

        // Save the message to MongoDB so it is stored permanently
        const newMessage = await Message.create({
          sender,
          senderRole,
          message,
        });

        // Send the message to ALL connected clients (customer + agent)
        // io.emit sends to everyone, including the sender
        io.emit("receiveMessage", newMessage);
      } catch (error) {
        console.error("Error saving message:", error.message);
      }
    });

    // This runs when a client disconnects (closes tab, loses internet, etc.)
    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
};

module.exports = socketHandler;
