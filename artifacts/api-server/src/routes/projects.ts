import { Router } from "express";
import { db, projectsTable } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/projects", async (req, res) => {
  try {
    const { admin, category, limit } = req.query;
    const conditions = [];
    if (!admin || admin !== "true") {
      conditions.push(eq(projectsTable.published, true));
    }
    if (category && typeof category === "string") {
      conditions.push(eq(projectsTable.category, category));
    }
    let query = db
      .select()
      .from(projectsTable)
      .orderBy(desc(projectsTable.displayOrder), desc(projectsTable.createdAt));
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as typeof query;
    }
    if (limit) {
      query = query.limit(Number(limit)) as typeof query;
    }
    const projects = await query;
    res.json(projects.map(mapProject));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/projects", requireAuth, async (req, res) => {
  try {
    const data = req.body;
    const [project] = await db.insert(projectsTable).values({
      titleAr: data.titleAr,
      titleEn: data.titleEn,
      slug: data.slug,
      category: data.category,
      coverImage: data.coverImage ?? null,
      gallery: data.gallery ?? [],
      technologies: data.technologies ?? [],
      clientName: data.clientName ?? null,
      duration: data.duration ?? null,
      descriptionAr: data.descriptionAr ?? null,
      descriptionEn: data.descriptionEn ?? null,
      results: data.results ?? [],
      published: data.published ?? false,
      displayOrder: data.displayOrder ?? 0,
    }).returning();
    res.status(201).json(mapProject(project));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/projects/slug/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const [project] = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.slug, slug))
      .limit(1);
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json(mapProject(project));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/projects/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [project] = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.id, id))
      .limit(1);
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json(mapProject(project));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/projects/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const updates: Record<string, unknown> = {};
    if (data.titleAr !== undefined) updates.titleAr = data.titleAr;
    if (data.titleEn !== undefined) updates.titleEn = data.titleEn;
    if (data.slug !== undefined) updates.slug = data.slug;
    if (data.category !== undefined) updates.category = data.category;
    if (data.coverImage !== undefined) updates.coverImage = data.coverImage;
    if (data.gallery !== undefined) updates.gallery = data.gallery;
    if (data.technologies !== undefined) updates.technologies = data.technologies;
    if (data.clientName !== undefined) updates.clientName = data.clientName;
    if (data.duration !== undefined) updates.duration = data.duration;
    if (data.descriptionAr !== undefined) updates.descriptionAr = data.descriptionAr;
    if (data.descriptionEn !== undefined) updates.descriptionEn = data.descriptionEn;
    if (data.results !== undefined) updates.results = data.results;
    if (data.published !== undefined) updates.published = data.published;
    if (data.displayOrder !== undefined) updates.displayOrder = data.displayOrder;
    const [project] = await db
      .update(projectsTable)
      .set(updates)
      .where(eq(projectsTable.id, id))
      .returning();
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json(mapProject(project));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/projects/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(projectsTable).where(eq(projectsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function mapProject(p: typeof projectsTable.$inferSelect) {
  return {
    id: p.id,
    titleAr: p.titleAr,
    titleEn: p.titleEn,
    slug: p.slug,
    category: p.category,
    coverImage: p.coverImage,
    gallery: p.gallery ?? [],
    technologies: p.technologies ?? [],
    clientName: p.clientName,
    duration: p.duration,
    descriptionAr: p.descriptionAr,
    descriptionEn: p.descriptionEn,
    results: p.results ?? [],
    published: p.published,
    displayOrder: p.displayOrder,
    createdAt: p.createdAt.toISOString(),
  };
}

export default router;
