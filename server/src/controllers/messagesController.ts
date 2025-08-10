import { Request, Response } from "express";
import * as messagesService from "../services/messagesService";
import { getIO } from "../socket";
import { logAudit } from "./auditController";

export const getMessages = async (req: Request, res: Response) => {
  try {
    const messages = await messagesService.getMessagesFiltered(
      req.query.keyword as string,
      req.query.from as string,
      req.query.to as string
    );
    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  const { user_id, content } = req.body;
  if (!user_id || !content) {
    return res.status(400).json({ error: "Missing user_id or content" });
  }
  try {
    const message = await messagesService.createMessage(user_id, content);
    getIO().emit("receiveMessage", message);
    await logAudit(user_id, "send_message", message.id);
    res.status(201).json(message);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

export const editMessage = async (req: Request, res: Response) => {
  const messageId = Number(req.params.id);
  const { content } = req.body;

  const user_id = (req as any).user.userId;

  if (!user_id) {
    return res.status(401).json({ message: "משתמש לא מאומת" });
  }

  try {
    const updatedMessage = await messagesService.updateMessage(
      messageId,
      user_id,
      content
    );
    if (!updatedMessage) {
      return res
        .status(403)
        .json({ message: "לא ניתן לערוך הודעה שלא שייכת לך או שאינה קיימת" });
    }
    getIO().emit("messageEdited", updatedMessage);
    await logAudit(user_id, "edit_message", messageId);
    res.json(updatedMessage);
  } catch (err) {
    console.error(err);
    res.status(500).send("שגיאת שרת");
  }
};

export const deleteMessage = async (req: Request, res: Response) => {
  const messageId = Number(req.params.id);
  const user_id = (req as any).user.userId;

  if (!user_id) {
    console.log("User not authenticated.");
    return res.status(401).json({ message: "משתמש לא מאומת" });
  }

  try {
    const deleted = await messagesService.deleteMessage(messageId, user_id);
    if (!deleted) {
      console.log("Deletion failed, message not found or user not authorized.");
      return res
        .status(403)
        .json({ message: "לא ניתן למחוק הודעה שלא שייכת לך או שאינה קיימת" });
    }
    getIO().emit("messageDeleted", messageId);
    await logAudit(user_id, "delete_message", messageId);
    res.status(204).send();
  } catch (err) {
    console.error("Error in deleteMessage controller:", err);
    res.status(500).send("שגיאת שרת");
  }
};