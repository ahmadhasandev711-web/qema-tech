import { Router } from "express";
import { db, blogPostsTable, blogCategoriesTable } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/blog-posts", async (req, res) => {
  try {
    const { admin, categoryId, page = "1", limit = "9" } = req.query;
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const offset = (pageNum - 1) * limitNum;

    const conditions = [];
    if (!admin || admin !== "true") {
      conditions.push(eq(blogPostsTable.published, true));
    }
    if (categoryId) {
      conditions.push(eq(blogPostsTable.categoryId, Number(categoryId)));
    }

    const baseQuery = db.select().from(blogPostsTable).orderBy(desc(blogPostsTable.createdAt));
    const countQuery = db.select().from(blogPostsTable);

    let posts;
    if (conditions.length > 0) {
      posts = await baseQuery
        .where(and(...conditions))
        .limit(limitNum)
        .offset(offset);
    } else {
      posts = await baseQuery.limit(limitNum).offset(offset);
    }

    // Get categories for each post
    const categories = await db.select().from(blogCategoriesTable);
    const categoryMap = new Map(categories.map(c => [c.id, c]));

    const allPosts = conditions.length > 0
      ? await countQuery.where(and(...conditions))
      : await countQuery;

    res.json({
      posts: posts.map(p => mapPost(p, categoryMap)),
      total: allPosts.length,
      page: pageNum,
      limit: limitNum,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/blog-posts", requireAuth, async (req, res) => {
  try {
    const data = req.body;
    const [post] = await db.insert(blogPostsTable).values({
      titleAr: data.titleAr,
      titleEn: data.titleEn,
      slug: data.slug,
      categoryId: data.categoryId ?? null,
      coverImage: data.coverImage ?? null,
      excerptAr: data.excerptAr ?? null,
      excerptEn: data.excerptEn ?? null,
      contentAr: data.contentAr ?? null,
      contentEn: data.contentEn ?? null,
      metaTitleAr: data.metaTitleAr ?? null,
      metaTitleEn: data.metaTitleEn ?? null,
      metaDescriptionAr: data.metaDescriptionAr ?? null,
      metaDescriptionEn: data.metaDescriptionEn ?? null,
      published: data.published ?? false,
      publishedAt: data.publishedAt ? new Date(data.publishedAt) : null,
    }).returning();
    const categories = await db.select().from(blogCategoriesTable);
    const categoryMap = new Map(categories.map(c => [c.id, c]));
    res.status(201).json(mapPost(post, categoryMap));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/blog-posts/slug/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const [post] = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.slug, slug))
      .limit(1);
    if (!post) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    const categories = await db.select().from(blogCategoriesTable);
    const categoryMap = new Map(categories.map(c => [c.id, c]));
    res.json(mapPost(post, categoryMap));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/blog-posts/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [post] = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.id, id))
      .limit(1);
    if (!post) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    const categories = await db.select().from(blogCategoriesTable);
    const categoryMap = new Map(categories.map(c => [c.id, c]));
    res.json(mapPost(post, categoryMap));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/blog-posts/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const updates: Record<string, unknown> = {};
    if (data.titleAr !== undefined) updates.titleAr = data.titleAr;
    if (data.titleEn !== undefined) updates.titleEn = data.titleEn;
    if (data.slug !== undefined) updates.slug = data.slug;
    if (data.categoryId !== undefined) updates.categoryId = data.categoryId;
    if (data.coverImage !== undefined) updates.coverImage = data.coverImage;
    if (data.excerptAr !== undefined) updates.excerptAr = data.excerptAr;
    if (data.excerptEn !== undefined) updates.excerptEn = data.excerptEn;
    if (data.contentAr !== undefined) updates.contentAr = data.contentAr;
    if (data.contentEn !== undefined) updates.contentEn = data.contentEn;
    if (data.metaTitleAr !== undefined) updates.metaTitleAr = data.metaTitleAr;
    if (data.metaTitleEn !== undefined) updates.metaTitleEn = data.metaTitleEn;
    if (data.metaDescriptionAr !== undefined) updates.metaDescriptionAr = data.metaDescriptionAr;
    if (data.metaDescriptionEn !== undefined) updates.metaDescriptionEn = data.metaDescriptionEn;
    if (data.published !== undefined) updates.published = data.published;
    if (data.publishedAt !== undefined) updates.publishedAt = data.publishedAt ? new Date(data.publishedAt) : null;

    const [post] = await db
      .update(blogPostsTable)
      .set(updates)
      .where(eq(blogPostsTable.id, id))
      .returning();
    if (!post) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    const categories = await db.select().from(blogCategoriesTable);
    const categoryMap = new Map(categories.map(c => [c.id, c]));
    res.json(mapPost(post, categoryMap));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/blog-posts/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.delete(blogPostsTable).where(eq(blogPostsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function mapPost(
  p: typeof blogPostsTable.$inferSelect,
  categoryMap: Map<number, typeof blogCategoriesTable.$inferSelect>
) {
  const category = p.categoryId ? categoryMap.get(p.categoryId) : undefined;
  return {
    id: p.id,
    titleAr: p.titleAr,
    titleEn: p.titleEn,
    slug: p.slug,
    categoryId: p.categoryId,
    category: category
      ? { id: category.id, nameAr: category.nameAr, nameEn: category.nameEn, slug: category.slug, createdAt: category.createdAt.toISOString() }
      : null,
    coverImage: p.coverImage,
    excerptAr: p.excerptAr,
    excerptEn: p.excerptEn,
    contentAr: p.contentAr,
    contentEn: p.contentEn,
    metaTitleAr: p.metaTitleAr,
    metaTitleEn: p.metaTitleEn,
    metaDescriptionAr: p.metaDescriptionAr,
    metaDescriptionEn: p.metaDescriptionEn,
    published: p.published,
    publishedAt: p.publishedAt?.toISOString() ?? null,
    createdAt: p.createdAt.toISOString(),
  };
}

export default router;
