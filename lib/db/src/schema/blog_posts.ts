import { pgTable, text, serial, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const blogPostsTable = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  titleAr: text("title_ar").notNull(),
  titleEn: text("title_en").notNull(),
  slug: text("slug").notNull().unique(),
  categoryId: integer("category_id"),
  coverImage: text("cover_image"),
  excerptAr: text("excerpt_ar"),
  excerptEn: text("excerpt_en"),
  contentAr: text("content_ar"),
  contentEn: text("content_en"),
  metaTitleAr: text("meta_title_ar"),
  metaTitleEn: text("meta_title_en"),
  metaDescriptionAr: text("meta_description_ar"),
  metaDescriptionEn: text("meta_description_en"),
  published: boolean("published").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertBlogPostSchema = createInsertSchema(blogPostsTable).omit({ id: true, createdAt: true });
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPostsTable.$inferSelect;
