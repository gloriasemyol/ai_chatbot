import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import { getAIReply } from "./aiService.js";
import { cacheGet, cacheSet } from "../utils/cache.js";

export const processMessage = async ({ user, conversationId, message, category }) => {
  let conversation;

  if (conversationId) {
    conversation = await Conversation.findOne({ _id: conversationId, user: user._id });
    if (!conversation) throw Object.assign(new Error("Conversation not found"), { status: 404 });
  } else {
    conversation = await Conversation.create({
      user: user._id,
      title: message.slice(0, 40),
      category: category || "casual",
    });
  }

  await Message.create({ conversation: conversation._id, role: "user", content: message });

  const recent = await Message.find({ conversation: conversation._id })
    .sort({ createdAt: -1 })
    .limit(20)
    .select("role content")
    .lean();
  const history = recent.reverse().map((m) => ({ role: m.role, content: m.content }));

  // Caching: only for the FIRST message of a chat, because later answers depend on history
  const botName = user.preferences?.chatbotName || "Nova";
  const isFirstMessage = history.length === 1;
  const cacheKey = `${conversation.category}|${botName}|${message.toLowerCase()}`;

  let reply = isFirstMessage ? cacheGet(cacheKey) : null;
  if (!reply) {
    reply = await getAIReply({ history, category: conversation.category, chatbotName: botName });
    if (isFirstMessage) cacheSet(cacheKey, reply);
  }

  const aiMessage = await Message.create({
    conversation: conversation._id,
    role: "assistant",
    content: reply,
  });
  await Conversation.updateOne({ _id: conversation._id }, { $set: { updatedAt: new Date() } });

  return { conversation, aiMessage };
};