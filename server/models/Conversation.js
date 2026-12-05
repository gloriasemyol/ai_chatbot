import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, default: "New chat" },
    category: { type: String, enum: ["casual", "professional", "creative"], default: "casual" },
  },
  { timestamps: true }
);

// Index = a book's table of contents. Finding a user's newest chats becomes very fast.
conversationSchema.index({ user: 1, updatedAt: -1 });

export default mongoose.model("Conversation", conversationSchema);