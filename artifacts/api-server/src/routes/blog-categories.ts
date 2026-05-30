import { Router } from "express";
import { db, blogCategoriesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/blog-categories", async (req, res) => {
  try {
    const categories = await db
      .select()
      .from(blogCategoriesTable)
      .orderBy(blogCategoriesTable.nameEn);
    res.json(categories.map(mapCategory));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/blog-categories", requireAuth, async (req, res) => {
  try {
    const { nameAr, nameEn, slug } = req.body;
    const [category] = await db
      .insert(blogCategoriesTable)
      .values({ nameAr, nameEn, slug })
      .returning();
    res.status(201).json(mapCategory(category));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/blog-categories/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(blogCategoriesTable).where(eq(blogCategoriesTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function mapCategory(c: typeof blogCategoriesTable.$inferSelect) {
  return {
    id: c.id,
    nameAr: c.nameAr,
    nameEn: c.nameEn,
    slug: c.slug,
    createdAt: c.createdAt.toISOString(),
  };
}

export default router;
