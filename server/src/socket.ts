import { Server as IOServer, Socket } from "socket.io";
import http from "http";
import jwt from "jsonwebtoken";
import pool from "./db";

interface OnlineUser {
  userId: string;
  user_name: string;
}

const connectedUsers = new Map<string, Set<string>>();

let io: IOServer | null = null;

export async function getOnlineUsersList(): Promise<OnlineUser[]> {
  const userIds = [...connectedUsers.keys()];
  if (userIds.length === 0) {
    return [];
  }

  try {
    const res = await pool.query("SELECT id, user_name FROM users WHERE id = ANY($1::int[])", [userIds]);
    return res.rows.map(row => ({ userId: row.id, user_name: row.user_name }));
  } catch (error) {
    console.error("Error fetching online user details:", error);
    return [];
  }
}

function broadcastOnlineUsers() {
  if (io) {
    getOnlineUsersList().then(users => {
      io!.emit("onlineUsers", users);
    });
  }
}

export function setupSocket(server: http.Server) {
  io = new IOServer(server, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("Authentication error"));

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
      (socket as any).userId = payload.userId;
      next();
    } catch (err) {
      console.error("JWT verification error:", err);
      next(new Error("Authentication error"));
    }
  });

  io.on("connection", async (socket: Socket) => {
    const userId = (socket as any).userId;

    if (!connectedUsers.has(userId)) {
      connectedUsers.set(userId, new Set());
    }
    connectedUsers.get(userId)!.add(socket.id);

    broadcastOnlineUsers();

    socket.on("getOnlineUsers", async () => {
      socket.emit("onlineUsers", await getOnlineUsersList());
    });

    socket.on("message", (message) => {
      io!.emit("receiveMessage", message);
    });

    socket.on("disconnect", async () => {
      const userSocketSet = connectedUsers.get(userId);
      if (userSocketSet) {
        userSocketSet.delete(socket.id);
        if (userSocketSet.size === 0) {
          connectedUsers.delete(userId);
        }
      }
      
      broadcastOnlineUsers();
    });
  });
}

export function getIO(): IOServer {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
}