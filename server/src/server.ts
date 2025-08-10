import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";

import authRoutes from "./routes/auth";
import usersRoute from "./routes/users";
import messagesRoute from "./routes/messages";
import auditsRoute from "./routes/audit";
import { errorHandler } from "./middleware/errorHandler";
import authMiddleware from "./middleware/authMiddleware";

import initializeDatabase from "./initialize";
import { setupSocket } from "./socket"; // ייבוא פונקציית ה-socket.io

dotenv.config();

export const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

const httpServer = createServer(app);

app.use("/auth", authRoutes);
app.use("/api/users", usersRoute);
app.use("/api/messages", authMiddleware, messagesRoute);
app.use("/api/audit", auditsRoute);

app.get("/", (req, res) => {
  res.send("Server is running 🎉");
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await initializeDatabase();
    console.log("Database initialized successfully. Starting server...");

    setupSocket(httpServer);
    console.log("Socket.io setup complete.");

    httpServer.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start the server due to a database error:", error);
    process.exit(1);
  }
}

startServer();
