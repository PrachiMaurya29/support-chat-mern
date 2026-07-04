// This component renders a single chat message bubble
// It changes color depending on whether the sender is a customer or agent

const ChatBubble = ({ msg, currentUserName }) => {
  // Check if this message was sent by the currently logged-in user
  const isOwnMessage = msg.sender === currentUserName;

  // Pick a CSS class based on the sender's role
  const bubbleClass =
    msg.senderRole === "agent" ? "bubble-agent" : "bubble-customer";

  // Format the timestamp into a readable time like "10:30 AM"
  const time = new Date(msg.timestamp || msg.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`chat-bubble-row ${isOwnMessage ? "own-message" : ""}`}>
      <div className={`chat-bubble ${bubbleClass}`}>
        <div className="chat-bubble-header">
          <span className="chat-bubble-sender">{msg.sender}</span>
          <span className="chat-bubble-role">({msg.senderRole})</span>
        </div>
        <p className="chat-bubble-text">{msg.message}</p>
        <span className="chat-bubble-time">{time}</span>
      </div>
    </div>
  );
};

export default ChatBubble;
