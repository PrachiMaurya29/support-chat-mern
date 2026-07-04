// This file creates ONE shared Socket.IO client connection
// We import this same "socket" object everywhere we need it,
// so we don't accidentally create multiple connections

import { io } from "socket.io-client";

// Connect to our backend server
// autoConnect is left as default (true) so it connects as soon as this file is imported
const socket = io("http://localhost:5000");

export default socket;
