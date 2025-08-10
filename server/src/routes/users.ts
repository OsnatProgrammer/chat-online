import express from "express";
import { getAllUsers, getOnlineUsers } from "../controllers/userController";
import authenticateToken from "../middleware/authMiddleware";

const router = express.Router();

router.get("/all", authenticateToken, getAllUsers);
router.get('/onlineUsers', authenticateToken, getOnlineUsers);

export default router;
