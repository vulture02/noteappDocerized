import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import ratelimiter from "./middleware/rateLimiter.js";
import cors from "cors";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

/* ================================
   ✅ CORS CONFIG (FIXED)
   ================================ */
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://noteappdocerized2.onrender.com",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* ================================
   MIDDLEWARE
   ================================ */
app.use(express.json());

// Apply rate limiter only to API routes
app.use("/api", ratelimiter);

/* ================================
   ROUTES
   ================================ */
app.use("/api/notes", notesRoutes);

/* ================================
   PRODUCTION: SERVE FRONTEND
   ================================ */
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(
      path.join(__dirname, "../frontend", "dist", "index.html")
    );
  });
}

/* ================================
   START SERVER
   ================================ */
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
  });
