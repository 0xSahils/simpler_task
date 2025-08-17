import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/user.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: "4mb" }));

// API routes
app.use("/api", authRoutes);
app.use("/api", userRoutes);

// Serve frontend build (SPA) from client/dist
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDist = path.resolve(__dirname, "../../client/dist");
app.use(express.static(clientDist));

// Health endpoint for quick check
app.get("/health", (_, res) => res.json({ ok: true }));

// SPA fallback: any non-API route serves index.html
app.get("*", (req, res) => {
  // Let API and static assets pass through
  if (req.path.startsWith("/api"))
    return res.status(404).json({ message: "Not found" });
  res.sendFile(path.join(clientDist, "index.html"));
});

const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect DB:", err.message);
    process.exit(1);
  });
