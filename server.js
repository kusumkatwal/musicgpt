import { createServer } from "http";
import { Server } from "socket.io";
const httpServer = createServer();
const io = new Server(httpServer, {
    cors: { origin: "*" },
});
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
// Export io to allow emitting events from other files
export { io };
