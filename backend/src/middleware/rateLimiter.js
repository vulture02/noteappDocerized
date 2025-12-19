import rateLimit from "express-rate-limit";

const rateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,            // 10 requests per minute per IP
  message: {
    message: "Too many requests, slow down!",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export default rateLimiter;
