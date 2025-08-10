import { Router } from "express";
import {
  getMessages,
  sendMessage,
  editMessage,
  deleteMessage,
} from "../controllers/messagesController";

const router = Router();

router.get("/", getMessages);
router.post("/", sendMessage);
router.put("/:id", editMessage);
router.delete("/:id", deleteMessage);

export default router;
