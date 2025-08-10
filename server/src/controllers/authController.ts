import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import * as authService from "../services/authService";
import { logAudit } from "./auditController";

export const register = async (req: Request, res: Response) => {
  try {
    const user = await authService.registerUser(req.body.user_name, req.body.password);
    
    const token = jwt.sign(
      { userId: user.id, role: user.role, user_name: user.user_name },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    return res.status(201).json({ token });
  } catch (err: any) {
    return res.status(err.status || 500).json({ message: err.message || "שגיאת שרת" });
  }
};


export const login = async (req: Request, res: Response) => {  
  try {
    const user = await authService.authenticateUser(req.body.user_name, req.body.password);
    
    const token = jwt.sign(
      { userId: user.id, role: user.role, user_name: user.user_name },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );
    
    await logAudit(user.id, "login");
    res.json({ token });
  } catch (err: any) {
    console.error(err);
    res.status(err.status || 500).json({ message: err.message || "שגיאת שרת" });
  }
};