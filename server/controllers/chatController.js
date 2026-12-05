import { processMessage } from "../services/chatService.js";

const MAX_LENGTH = 4000;

export const sendMessage = async (req, res) => {
  try {
    const { message, conversationId, category } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ message: "Message cannot be empty" });
    }
    if (message.length > MAX_LENGTH) {
      return res.status(400).json({ message: `Message is too long (max ${MAX_LENGTH} characters)` });
    }
    if (category && !["casual", "professional", "creative"].includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const result = await processMessage({
      user: req.user,
      conversationId,
      message: message.trim(),
      category,
    });
    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
};