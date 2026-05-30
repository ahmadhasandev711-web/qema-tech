import { Router } from "express";
import { db, settingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/settings", async (req, res) => {
  try {
    const [row] = await db.select().from(settingsTable).where(eq(settingsTable.id, "main")).limit(1);
    if (!row) {
      const [created] = await db.insert(settingsTable).values({ id: "main" }).returning();
      res.json(mapSettings(created));
      return;
    }
    res.json(mapSettings(row));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/settings", requireAuth, async (req, res) => {
  try {
    const data = req.body;
    const updates: Record<string, unknown> = {};
    if (data.phone !== undefined) updates.phone = data.phone;
    if (data.email !== undefined) updates.email = data.email;
    if (data.whatsapp !== undefined) updates.whatsapp = data.whatsapp;
    if (data.instagram !== undefined) updates.instagram = data.instagram;
    if (data.facebook !== undefined) updates.facebook = data.facebook;
    if (data.linkedin !== undefined) updates.linkedin = data.linkedin;
    if (data.heroStatsClients !== undefined) updates.heroStatsClients = data.heroStatsClients;
    if (data.heroStatsProjects !== undefined) updates.heroStatsProjects = data.heroStatsProjects;
    if (data.heroStatsSatisfaction !== undefined) updates.heroStatsSatisfaction = data.heroStatsSatisfaction;
    if (data.heroStatsGrowth !== undefined) updates.heroStatsGrowth = data.heroStatsGrowth;

    const [existing] = await db.select().from(settingsTable).where(eq(settingsTable.id, "main")).limit(1);
    let result;
    if (existing) {
      const [updated] = await db.update(settingsTable).set(updates).where(eq(settingsTable.id, "main")).returning();
      result = updated;
    } else {
      const [created] = await db.insert(settingsTable).values({ id: "main", ...updates }).returning();
      result = created;
    }
    res.json(mapSettings(result));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function mapSettings(s: typeof settingsTable.$inferSelect) {
  return {
    phone: s.phone,
    email: s.email,
    whatsapp: s.whatsapp,
    instagram: s.instagram,
    facebook: s.facebook,
    linkedin: s.linkedin,
    heroStatsClients: s.heroStatsClients,
    heroStatsProjects: s.heroStatsProjects,
    heroStatsSatisfaction: s.heroStatsSatisfaction,
    heroStatsGrowth: s.heroStatsGrowth,
  };
}

export default router;
