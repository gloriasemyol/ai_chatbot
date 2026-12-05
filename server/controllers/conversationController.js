import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

export const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({ user: req.user._id })
      .sort({ updatedAt: -1 })
      .select("title category updatedAt")
      .lean();
    res.json({ conversations });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getConversation = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid conversation id" });
    }
    const conversation = await Conversation.findOne({ _id: req.params.id, user: req.user._id }).lean();
    if (!conversation) return res.status(404).json({ message: "Conversation not found" });
    const messages = await Message.find({ conversation: conversation._id }).sort({ createdAt: 1 }).lean();
    res.json({ conversation, messages });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteConversation = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid conversation id" });
    }
    const conversation = await Conversation.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!conversation) return res.status(404).json({ message: "Conversation not found" });
    await Message.deleteMany({ conversation: conversation._id });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};