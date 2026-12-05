import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { processMessage } from "../services/chatService.js";

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      methods: ["GET", "POST"],
    },
  });

  // Check the login ticket when someone connects
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) {
        return next(new Error("Authentication token required"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("-password");
      if (!user) {
        return next(new Error("Unauthorized"));
      }

      socket.userId = user._id;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    let busy = false; // one message at a time per person

    socket.on("chat:send", async ({ message, conversationId, category } = {}) => {
      if (busy) return;
      if (typeof message !== "string" || !message.trim() || message.length > 4000) {
        return socket.emit("chat:error", { message: "Invalid message" });
      }

      busy = true;
      try {
        const user = await User.findById(socket.userId); // fresh copy, so new settings apply
        const result = await processMessage({
          user,
          conversationId,
          message: message.trim(),
          category,
        });
        socket.emit("chat:reply", result);
      } catch (err) {
        socket.emit("chat:error", { message: err.message || "Something went wrong" });
      } finally {
        busy = false;
      }
    });
  });

  return io;
};