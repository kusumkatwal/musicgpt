import { Server } from "socket.io";

let io: Server;

export const initSocket = (server: any) => {
  if (!io) {
    io = new Server(server, {
      cors: { origin: "*" },
    });

    io.on("connection", (socket) => {
      socket.on("GENERATION_STARTED", (data) => {
        socket.broadcast.emit("GENERATION_STARTED", data);
      });

      socket.on("GENERATION_PROGRESS", (data) => {
        socket.broadcast.emit("GENERATION_PROGRESS", data);
      });

      socket.on("GENERATION_COMPLETE", (data) => {
        socket.broadcast.emit("GENERATION_COMPLETE", data);
      });
    });
  }
  return io;
};
