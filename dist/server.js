"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = void 0;
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const httpServer = (0, http_1.createServer)();
const io = new socket_io_1.Server(httpServer, {
    cors: { origin: "*" },
});
exports.io = io;
// Handle client connections
io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    // Optional: listen to messages from client
    socket.on("message", (msg) => {
        console.log("Received from client:", msg);
    });
});
// Start the server on port 4000
httpServer.listen(4000, () => {
    console.log("Socket.IO server running on http://localhost:4000");
});
