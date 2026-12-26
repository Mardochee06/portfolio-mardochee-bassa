import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export const siteProfile = pgTable("site_profile", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  displayName: text("display_name").notNull(),
  roleTitle: text("role_title").notNull(),
  tagline: text("tagline").notNull(),
  shortBio: text("short_bio").notNull(),
  longBio: text("long_bio").notNull(),
  vision: text("vision").notNull(),
  location: text("location").notNull(),
  availabilityText: text("availability_text").notNull(),
  availableForWork: boolean("available_for_work").notNull().default(true),
  avatarUrl: text("avatar_url").notNull(),
  cvUrl: text("cv_url").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  whatsappNumber: text("whatsapp_number").notNull(),
  githubUrl: text("github_url").notNull(),
  linkedinUrl: text("linkedin_url").notNull(),
  externalLinks: jsonb("external_links")
    .$type<Array<{ label: string; url: string }>>()
    .notNull()
    .default([]),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type ProjectStatus = "en_production" | "termine" | "en_developpement";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  category: text("category").notNull(), // ex: "Web", "Mobile", "Web & Mobile"
  accentColor: text("accent_color").notNull().default("#0D6E5C"),
  problem: text("problem").notNull(),
  objectives: text("objectives").notNull(),
  features: jsonb("features").$type<string[]>().notNull().default([]),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  status: text("status").$type<ProjectStatus>().notNull().default("en_developpement"),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(true),
  demoUrl: text("demo_url").notNull().default(""),
  githubUrl: text("github_url").notNull().default(""),
  coverImageUrl: text("cover_image_url").notNull().default(""),
  screenshots: jsonb("screenshots")
    .$type<Array<{ url: string; caption: string }>>()
    .notNull()
    .default([]),
  year: text("year").notNull().default("2025"),
  clientOrContext: text("client_or_context").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type SkillLevel = "maitrise" | "utilise";

export const skills = pgTable("skills", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  level: text("level").$type<SkillLevel>().notNull().default("maitrise"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const experiences = pgTable("experiences", {
  id: serial("id").primaryKey(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  period: text("period").notNull(),
  location: text("location").notNull().default(""),
  description: text("description").notNull(),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
});

export type EducationType = "formation" | "certification";

export const educationCertifications = pgTable("education_certifications", {
  id: serial("id").primaryKey(),
  type: text("type").$type<EducationType>().notNull().default("certification"),
  title: text("title").notNull(),
  organization: text("organization").notNull(),
  dateLabel: text("date_label").notNull(),
  details: text("details").notNull().default(""),
  credentialUrl: text("credential_url").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  projectType: text("project_type").notNull().default("Projet freelance"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type SiteProfile = typeof siteProfile.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Skill = typeof skills.$inferSelect;
export type Experience = typeof experiences.$inferSelect;
export type EducationCertification = typeof educationCertifications.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type AdminUser = typeof adminUsers.$inferSelect;
