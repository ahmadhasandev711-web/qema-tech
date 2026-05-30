import { Router } from "express";
import { generateToken, requireAuth } from "../middlewares/auth";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "qema2024admin";

router.post("/auth/login", (req, res) => {
  const { password } = req.body;
  if (!password || password !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }
  const token = generateToken();
  res.json({ token });
});

router.post("/auth/logout", (_req, res) => {
  res.json({ success: true });
});

router.get("/auth/me", requireAuth, (_req, res) => {
  res.json({ authenticated: true });
});

export default router;
