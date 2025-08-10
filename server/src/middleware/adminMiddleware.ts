import { Request, Response, NextFunction } from "express";

export default function authorizeAdmin(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user;
  if (!user || user.role !== "admin") return res.sendStatus(403);
  next();
}
