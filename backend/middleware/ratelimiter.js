import rateLimit from "express-rate-limit";

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: {
    message: "Too many attempt, Please Try Again Later",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
