import User from "../models/User.js";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

export const getStats = async (req, res) => {
  try {
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [users, conversations, messages, liked, disliked, daily, recentUsers] = await Promise.all([
      User.countDocuments(),
      Conversation.countDocuments(),
      Message.countDocuments(),
      Message.countDocuments({ rating: 1 }),
      Message.countDocuments({ rating: -1 }),
      Message.aggregate([
        { $match: { role: "user", createdAt: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      User.find().sort({ createdAt: -1 }).limit(5).select("name email createdAt").lean(),
    ]);

    res.json({ users, conversations, messages, liked, disliked, daily, recentUsers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};