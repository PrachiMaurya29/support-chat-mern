// This is the main chat page where customers and agents send/receive messages

import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import socket from "../services/socket";
import useAuth from "../hooks/useAuth";
import ChatBubble from "../components/ChatBubble";

const Chat = () => {
  const { user } = useAuth();

  // Holds all chat messages (loaded from DB + new real-time ones)
  const [messages, setMessages] = useState([]);

  // Holds the text currently typed in the input box
  const [newMessage, setNewMessage] = useState("");

  // A reference to the bottom of the chat, used for auto-scrolling
  const chatEndRef = useRef(null);

  // STEP 1: Load previous messages from the database when the page loads
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await api.get("/messages");
        setMessages(response.data);
      } catch (error) {
        console.error("Failed to load messages:", error);
      }
    };

    fetchMessages();
  }, []);

  // STEP 2: Listen for real-time messages coming from Socket.IO
  useEffect(() => {
    // This function runs whenever the server sends a "receiveMessage" event
    const handleReceiveMessage = (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    socket.on("receiveMessage", handleReceiveMessage);

    // Cleanup: remove the listener when this component unmounts
    // This prevents duplicate messages if the component re-renders
    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };
  }, []);

  // STEP 3: Auto-scroll to the latest message whenever messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // STEP 4: Send a new message
  const handleSend = (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return; // don't send empty messages

    // Build the message object
    const messageData = {
      sender: user.name,
      senderRole: user.role,
      message: newMessage,
    };

    // Emit the message to the server through Socket.IO
    // The server will save it to MongoDB and broadcast it back to everyone
    socket.emit("sendMessage", messageData);

    // Clear the input box
    setNewMessage("");
  };

  return (
    <div className="page-container chat-page">
      <div className="chat-layout">
        {/* LEFT SIDE: simple chat info panel */}
        <div className="chat-info-panel">
          <h3>Chat Info</h3>
          <p>
            <strong>Logged in as:</strong> {user.name}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
          <p className="chat-info-note">
            {user.role === "customer"
              ? "A support agent will reply to you shortly."
              : "You can see and reply to customer messages here."}
          </p>
        </div>

        {/* RIGHT SIDE: the actual chat window */}
        <div className="chat-window">
          <div className="chat-messages">
            {messages.length === 0 && (
              <p className="no-messages-text">No messages yet. Say hello!</p>
            )}

            {messages.map((msg) => (
              <ChatBubble key={msg._id} msg={msg} currentUserName={user.name} />
            ))}

            {/* This empty div is what we scroll to */}
            <div ref={chatEndRef}></div>
          </div>

          {/* Message input form */}
          <form className="chat-input-form" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
