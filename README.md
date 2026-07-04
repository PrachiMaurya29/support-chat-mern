# Real-Time Support Chat Application

A beginner-friendly full stack MERN application where **Customers** and **Support Agents**
can chat with each other in real time using Socket.IO.

## Tech Stack

**Frontend:** React (Vite), React Router DOM, Axios, Socket.IO Client, plain CSS
**Backend:** Node.js, Express.js, Socket.IO
**Database:** MongoDB + Mongoose
**Auth:** JWT + bcrypt

## Folder Structure

```
support-chat/
  backend/
    config/db.js
    controllers/authController.js
    controllers/messageController.js
    middleware/authMiddleware.js
    models/User.js
    models/Message.js
    routes/authRoutes.js
    routes/messageRoutes.js
    socket/socketHandler.js
    server.js
    package.json
    .env.example
  frontend/
    src/
      components/Navbar.jsx
      components/ChatBubble.jsx
      components/ProtectedRoute.jsx
      pages/Home.jsx
      pages/Register.jsx
      pages/Login.jsx
      pages/Chat.jsx
      pages/NotFound.jsx
      services/api.js
      services/socket.js
      context/AuthContext.jsx
      hooks/useAuth.js
      App.jsx
      main.jsx
      index.css
    package.json
    vite.config.js
    index.html
```

## 1. MongoDB Setup

You need a running MongoDB instance. Two options:

**Option A - Local MongoDB**
1. Install MongoDB Community Server from mongodb.com
2. Start it (it usually runs automatically as a service, or run `mongod`)
3. Use this connection string: `mongodb://127.0.0.1:27017/support-chat`

**Option B - MongoDB Atlas (cloud, free tier)**
1. Create a free cluster at mongodb.com/atlas
2. Create a database user and whitelist your IP (or 0.0.0.0/0 for testing)
3. Copy the connection string they give you and use it as `MONGO_URI`

## 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your `MONGO_URI`, `JWT_SECRET`, and `PORT`.

Run the backend:

```bash
npm run dev
```

You should see:
```
MongoDB Connected Successfully
Server running on http://localhost:5000
```

## 3. Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## 4. How to Test

1. Open the app in two different browser windows (or one normal + one incognito).
2. In window 1, register as a **Customer**.
3. In window 2, register as a **Support Agent**.
4. Both go to the Chat page.
5. Type a message in either window — it appears instantly in both, with different
   colored bubbles (blue = customer, green = agent).

## 5. How Socket.IO Works in This Project

- The backend creates a Socket.IO server attached to the same HTTP server as Express (`server.js`).
- `backend/socket/socketHandler.js` listens for a `sendMessage` event from any connected client.
  When it receives one, it saves the message to MongoDB, then broadcasts it to **all**
  connected clients using `io.emit("receiveMessage", ...)`.
- The frontend (`frontend/src/services/socket.js`) creates one shared socket connection.
- `Chat.jsx` emits `sendMessage` when the user hits Send, and listens for `receiveMessage`
  to update the messages list in real time.
- On page load, `Chat.jsx` also calls `GET /api/messages` once to load full chat history
  from MongoDB, so old messages aren't lost on refresh.

## 6. Sample MongoDB Data

**users collection**
```json
{
  "_id": "665f1b2e8c1a2b0012345678",
  "name": "John Customer",
  "email": "john@example.com",
  "password": "$2a$10$hashedpasswordstring...",
  "role": "customer"
}
```

**messages collection**
```json
{
  "_id": "665f1c3f8c1a2b0012345679",
  "sender": "John Customer",
  "senderRole": "customer",
  "message": "Hi, I need help with my order.",
  "timestamp": "2026-07-04T10:15:00.000Z"
}
```

## 7. Common Errors and Solutions

| Error | Solution |
|---|---|
| `MongoDB Connection Failed` | Make sure MongoDB is running locally, or your Atlas connection string / IP whitelist is correct |
| `CORS error` in browser console | Make sure backend `.env` `CLIENT_URL` matches your frontend URL (default `http://localhost:5173`) |
| `Not authorized, no token` | You are calling a protected API without logging in first — login again so a new token is saved |
| Messages not appearing in real time | Make sure both backend (`5000`) and frontend (`5173`) are running at the same time |
| `EADDRINUSE` port already in use | Another process is using port 5000 or 5173 — stop it or change the `PORT` in `.env` |
| `npm install` fails | Make sure you have Node.js v18+ installed (`node -v`) |

## 8. Expected UI

- **Navbar**: blue bar at top with "Support Chat" logo and Home/Login/Register or Chat/Logout links.
- **Home Page**: centered welcome message with Login/Register (or "Go to Chat") buttons.
- **Login / Register Pages**: centered white card form with input fields and a role dropdown (Register only).
- **Chat Page**: left panel shows your name/role, right panel shows scrollable chat bubbles
  (blue for customers, green for agents) and a message input bar at the bottom.
- **404 Page**: large "404" text with a "Go Back Home" button.
- Fully responsive — the chat layout stacks vertically on tablet/mobile screens.

## Notes for Beginners

- Passwords are hashed with bcrypt before being saved — we never store plain text passwords.
- JWT tokens are stored in `localStorage` on the frontend and sent with every API request.
- Socket.IO handles instant delivery; the REST API (`GET/POST /api/messages`) is used mainly
  to load chat history and as a backup persistence path.
