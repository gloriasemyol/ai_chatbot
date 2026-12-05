import http from "http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import dns from "node:dns";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import conversationRoutes from "./routes/conversationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { apiLimiter, authLimiter, chatLimiter } from "./middleware/rateLimiter.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import { initSocket } from "./socket/index.js";

dotenv.config();

// Use Google / Cloudflare DNS if local ISP DNS blocks or fails SRV lookups
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);

connectDB();

const app = express();
app.set("trust proxy", 1); // needed on Render so rate limiting sees real user IPs

app.use(helmet()); // safety headers
app.use(
  cors({
    origin: process.env.CLIENT_URL, // only our frontend may call us
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);
app.use(express.json({ limit: "10kb" })); // refuse giant requests

app.get("/", (req, res) => res.json({ message: "ai_chatbot server is alive ✨" }));

app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/chat", chatLimiter, chatRoutes);
app.use("/api/conversations", conversationRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));