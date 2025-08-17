import { Router } from "express";
import multer from "multer";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
}); // 2MB
const JWT_SECRET = process.env.JWT_SECRET || "devsecret";

function auth(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Missing token" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// Dashboard data (mock realistic numbers)
router.get("/dashboard", auth, async (req, res) => {
  // In real apps, compute from DB based on req.user.sub
  res.json({
    projects: { total: 12, activeThisWeek: 3 },
    tasks: { total: 48, dueTomorrow: 7 },
    activity: [
      "Signed in from Chrome on Windows",
      "Updated profile picture",
      "Invited a new teammate",
    ],
    quickLinks: [
      { label: "Manage Account", href: "#" },
      { label: "Create Project", href: "#" },
      { label: "Support", href: "#" },
    ],
    announcements: [
      "New dark theme, improved performance, and fresh components shipped this week.",
    ],
  });
});

// Update profile basic fields
router.patch("/profile", auth, async (req, res) => {
  const { name } = req.body || {};
  const user = await User.findById(req.user.sub);
  if (!user) return res.status(404).json({ message: "User not found" });
  if (name && typeof name === "string") user.name = name;
  await user.save();
  res.json({ id: user._id, name: user.name, email: user.email });
});

// Upload avatar (store base64 in DB for simplicity)
router.post("/avatar", auth, upload.single("avatar"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  const user = await User.findById(req.user.sub);
  if (!user) return res.status(404).json({ message: "User not found" });
  const mime = req.file.mimetype;
  if (!mime.startsWith("image/"))
    return res.status(400).json({ message: "Invalid image" });
  const base64 = `data:${mime};base64,${req.file.buffer.toString("base64")}`;
  user.avatar = base64;
  await user.save();
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
  });
});

export default router;
