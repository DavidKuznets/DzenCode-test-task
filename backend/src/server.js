import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { orders } from "./db.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });
let activeSessions = 0;
app.use(cors());
app.use(express.json());
app.get("/api/health", (_request, response) => response.json({ status: "ok" }));
app.get("/api/orders", (_request, response) => response.json(orders));
app.get("/api/products", (_request, response) =>
  response.json(orders.flatMap((order) => order.products)),
);
app.delete("/api/orders/:id", (request, response) => {
  const index = orders.findIndex(
    (order) => order.id === Number(request.params.id),
  );
  if (index < 0) return response.status(404).json({ error: "Order not found" });
  orders.splice(index, 1);
  return response.status(204).end();
});
io.on("connection", (socket) => {
  activeSessions += 1;
  io.emit("sessions", activeSessions);
  socket.on("disconnect", () => {
    activeSessions -= 1;
    io.emit("sessions", activeSessions);
  });
});
const port = Number(process.env.PORT ?? 4000);
httpServer.listen(port, () =>
  console.log(`Inventory API listening on ${port}`),
);
