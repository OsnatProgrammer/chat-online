import { Request, Response } from "express";
import * as auditService from "../services/auditService";

export const logAudit = auditService.logAudit;

export const getAuditLogs = async (req: Request, res: Response) => {
  try {
    const logs = await auditService.getAuditLogs();
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
