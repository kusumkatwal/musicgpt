// server.ts
import { createServer } from "http";
import { initSocket } from "../lib/socket_server";

const server = createServer();
const io = initSocket(server);

server.listen(4000, () => {
  console.log("Socket server running on http://localhost:4000");
});
