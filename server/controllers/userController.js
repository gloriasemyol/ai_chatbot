import mongoose from "mongoose";
import User from "../models/User.js";
import Message from "../models/Message.js";
import Conversation from "../models/Conversation.js";
import userPayload from "../utils/userPayload.js";

export const updatePreferences = async (req, res) => {
  try {
    const { chatbotName, theme } = req.body;
    const update = {};

    if (chatbotName !== undefined) {
      if (typeof chatbotName !== "string" || !chatbotName.trim() || chatbotName.length > 30) {
        return res.status(400).json({ message: "Chatbot name must be 1 to 30 characters" });
      }
      update["preferences.chatbotName"] = chatbotName.trim();
    }
    if (theme !== undefined) {
      if (!["dark", "light"].includes(theme)) {
        return res.status(400).json({ message: "Theme must be dark or light" });
      }
      update["preferences.theme"] = theme;
    }

    const user = await User.findByIdAndUpdate(req.user._id, { $set: update }, { new: true });
    res.json({ user: userPayload(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const rateMessage = async (req, res) => {
  try {
    const { rating } = req.body;
    if (![-1, 0, 1].includes(rating)) {
      return res.status(400).json({ message: "Rating must be -1, 0 or 1" });
    }
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid message id" });
    }

    const message = await Message.findById(req.params.id);
    if (!message || message.role !== "assistant") {
      return res.status(404).json({ message: "Message not found" });
    }
    // Make sure this message belongs to this user's conversation
    const owns = await Conversation.exists({ _id: message.conversation, user: req.user._id });
    if (!owns) return res.status(404).json({ message: "Message not found" });

    message.rating = rating;
    await message.save();
    res.json({ message: "Rated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};