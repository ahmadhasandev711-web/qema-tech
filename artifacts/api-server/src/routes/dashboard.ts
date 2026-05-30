import { Router } from "express";
import { db, projectsTable, blogPostsTable, leadsTable } from "@workspace/db";
import { eq, desc, and, gte } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/dashboard/stats", requireAuth, async (req, res) => {
  try {
    const [allProjects, allPosts, allLeads] = await Promise.all([
      db.select().from(projectsTable),
      db.select().from(blogPostsTable),
      db.select().from(leadsTable),
    ]);

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const newLeadsThisWeek = allLeads.filter(
      l => l.createdAt >= oneWeekAgo
    ).length;

    const leadsByStatus = {
      new: allLeads.filter(l => l.status === "new").length,
      in_progress: allLeads.filter(l => l.status === "in_progress").length,
      converted: allLeads.filter(l => l.status === "converted").length,
      closed: allLeads.filter(l => l.status === "closed").length,
    };

    res.json({
      totalProjects: allProjects.length,
      publishedProjects: allProjects.filter(p => p.published).length,
      totalBlogPosts: allPosts.length,
      publishedBlogPosts: allPosts.filter(p => p.published).length,
      totalLeads: allLeads.length,
      newLeadsThisWeek,
      leadsByStatus,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/recent-leads", requireAuth, async (req, res) => {
  try {
    const leads = await db
      .select()
      .from(leadsTable)
      .orderBy(desc(leadsTable.createdAt))
      .limit(5);
    res.json(leads.map(l => ({
      id: l.id,
      name: l.name,
      email: l.email,
      phone: l.phone,
      service: l.service,
      message: l.message,
      status: l.status,
      createdAt: l.createdAt.toISOString(),
    })));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
