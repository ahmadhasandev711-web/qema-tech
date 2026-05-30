import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const settingsTable = pgTable("settings", {
  id: text("id").primaryKey().default("main"),
  phone: text("phone").notNull().default("+20 100 000 0000"),
  email: text("email").notNull().default("info@qema-tech.com"),
  whatsapp: text("whatsapp").notNull().default("+201000000000"),
  instagram: text("instagram").notNull().default("https://instagram.com/qematech"),
  facebook: text("facebook").notNull().default("https://facebook.com/qematech"),
  linkedin: text("linkedin").notNull().default("https://linkedin.com/company/qematech"),
  heroStatsClients: integer("hero_stats_clients").notNull().default(150),
  heroStatsProjects: integer("hero_stats_projects").notNull().default(200),
  heroStatsSatisfaction: integer("hero_stats_satisfaction").notNull().default(97),
  heroStatsGrowth: integer("hero_stats_growth").notNull().default(5),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertSettingsSchema = createInsertSchema(settingsTable).omit({ id: true, updatedAt: true });
export type InsertSettings = z.infer<typeof insertSettingsSchema>;
export type Settings = typeof settingsTable.$inferSelect;
