import { Router } from "express";
import { db, leadsTable } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/leads", requireAuth, async (req, res) => {
  try {
    const { status, service, page = "1", limit = "20" } = req.query;
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const offset = (pageNum - 1) * limitNum;

    const conditions = [];
    if (status && typeof status === "string") {
      conditions.push(eq(leadsTable.status, status));
    }
    if (service && typeof service === "string") {
      conditions.push(eq(leadsTable.service, service));
    }

    const baseQuery = db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt));
    let leads, all;
    if (conditions.length > 0) {
      leads = await baseQuery.where(and(...conditions)).limit(limitNum).offset(offset);
      all = await db.select().from(leadsTable).where(and(...conditions));
    } else {
      leads = await baseQuery.limit(limitNum).offset(offset);
      all = await db.select().from(leadsTable);
    }

    res.json({
      leads: leads.map(mapLead),
      total: all.length,
      page: pageNum,
      limit: limitNum,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/leads", async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;
    if (!name || !phone) {
      res.status(400).json({ error: "Name and phone are required" });
      return;
    }
    const [lead] = await db.insert(leadsTable).values({
      name,
      email: email ?? null,
      phone,
      service: service ?? null,
      message: message ?? null,
      status: "new",
    }).returning();
    res.status(201).json(mapLead(lead));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/leads/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [lead] = await db.select().from(leadsTable).where(eq(leadsTable.id, id)).limit(1);
    if (!lead) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }
    res.json(mapLead(lead));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/leads/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;
    const [lead] = await db
      .update(leadsTable)
      .set({ status })
      .where(eq(leadsTable.id, id))
      .returning();
    if (!lead) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }
    res.json(mapLead(lead));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/leads/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(leadsTable).where(eq(leadsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function mapLead(l: typeof leadsTable.$inferSelect) {
  return {
    id: l.id,
    name: l.name,
    email: l.email,
    phone: l.phone,
    service: l.service,
    message: l.message,
    status: l.status,
    createdAt: l.createdAt.toISOString(),
  };
}

export default router;
