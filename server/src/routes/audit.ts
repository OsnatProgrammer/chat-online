import express from "express";
import { getAuditLogs } from "../controllers/auditController";
import authenticateToken from "../middleware/authMiddleware";
import authorizeAdmin from "../middleware/adminMiddleware";

const router = express.Router();

router.get("/", authenticateToken, authorizeAdmin, getAuditLogs);

export default router;
