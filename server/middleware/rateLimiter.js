import rateLimit from "express-rate-limit";

const make = (windowMinutes, limit, message) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message },
  });

export const apiLimiter = make(15, 300, "Too many requests. Please slow down.");
export const authLimiter = make(15, 30, "Too many login attempts. Try again in 15 minutes.");
export const chatLimiter = make(1, 15, "You're sending messages too fast. Wait a minute.");