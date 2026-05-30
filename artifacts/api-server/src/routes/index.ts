import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import projectsRouter from "./projects";
import blogCategoriesRouter from "./blog-categories";
import blogPostsRouter from "./blog-posts";
import leadsRouter from "./leads";
import settingsRouter from "./settings";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(projectsRouter);
router.use(blogCategoriesRouter);
router.use(blogPostsRouter);
router.use(leadsRouter);
router.use(settingsRouter);
router.use(dashboardRouter);

export default router;
