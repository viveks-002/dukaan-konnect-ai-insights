import { Router } from "express";
import {
  getConversations,
  getConversation,
  createConversation,
  deleteConversation,
} from "../controllers/conversationController.js";

const router = Router();

router.route("/").get(getConversations).post(createConversation);
router.route("/:id").get(getConversation).delete(deleteConversation);

export default router;