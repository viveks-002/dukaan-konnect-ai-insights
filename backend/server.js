import "dotenv/config";
import path from "node:path";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import errorHandler from "./middleware/errorHandler.js";
// adminAuth wala import hata ke ye do
import authRoutes from "./routes/authRoutes.js";
import requireAuth from "./middleware/requireAuth.js";
import conversationRoutes from "./routes/conversationRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

if (!process.env.ADMIN_PASSWORD || !process.env.JWT_SECRET) {
  throw new Error("ADMIN_PASSWORD aur JWT_SECRET set karo");
}

const app = express();
const dist = path.join(import.meta.dirname, "../frontend/dist");

app.set("trust proxy", 1);
app.use(cors());
app.use(express.json());
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }), authRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/chat", rateLimit({ windowMs: 10 * 60 * 1000, limit: 20 }), chatRoutes);
app.use("/api/conversations", conversationRoutes);
app.use("/api/analysis", analysisRoutes);

app.use(express.static(dist));
app.get("/{*splat}", (req, res) => res.sendFile(path.join(dist, "index.html")));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
} catch (err) {
  console.error("Startup failed:", err.message);
  process.exit(1);
}