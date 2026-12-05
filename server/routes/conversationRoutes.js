import express from "express";
import { getConversations, getConversation, deleteConversation } from "../controllers/conversationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect); // every route below needs login

router.get("/", getConversations);
router.get("/:id", getConversation);
router.delete("/:id", deleteConversation);

export default router;