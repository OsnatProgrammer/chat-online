import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import usersRoute from "./routes/users";
import messagesRoute from "./routes/messages";
import auditsRoute from "./routes/audit";
import { createServer } from "http";
import { setupSocket } from "./socket";
import { errorHandler } from "./middleware/errorHandler";
import authMiddleware from "./middleware/authMiddleware";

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

setupSocket(httpServer);

app.use("/auth", authRoutes);
app.use("/api/users", usersRoute);
app.use("/api/messages", authMiddleware, messagesRoute);
app.use("/api/audit", auditsRoute);

app.get("/", (req, res) => {
  res.send("Server is running 🎉");
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
