import fs from "fs/promises";
import path from "path";
import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import {
  siteProfile,
  projects,
  skills,
  experiences,
  educationCertifications,
  contactMessages,
  adminUsers,
  type SiteProfile,
  type Project,
  type Skill,
  type Experience,
  type EducationCertification,
  type ContactMessage,
  type AdminUser,
} from "@/db/schema";
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCES,
  DEFAULT_EDUCATION_CERTIFICATIONS,
} from "./defaults";
import { hashPassword } from "./auth";

// Stockage local JSON utilisé uniquement en dev tant que DATABASE_URL (Neon) n'est pas configuré
interface LocalStore {
  profile: SiteProfile;
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  educationCertifications: EducationCertification[];
  contactMessages: ContactMessage[];
  adminUser: AdminUser;
}

const LOCAL_STORE_PATH = path.join(process.cwd(), "data", "local-store.json");

function createInitialLocalStore(): LocalStore {
  const now = new Date();
  const initialEmail = process.env.ADMIN_EMAIL || "bassamardoche@gmail.com";
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD || "ChangeMe2026!";

  return {
    profile: { id: 1, ...DEFAULT_PROFILE, updatedAt: now },
    projects: DEFAULT_PROJECTS.map((p, idx) => ({
      id: idx + 1,
      ...p,
      createdAt: now,
      updatedAt: now,
    })),
    skills: DEFAULT_SKILLS.map((s, idx) => ({ id: idx + 1, ...s })),
    experiences: DEFAULT_EXPERIENCES.map((e, idx) => ({ id: idx + 1, ...e })),
    educationCertifications: DEFAULT_EDUCATION_CERTIFICATIONS.map((ec, idx) => ({
      id: idx + 1,
      ...ec,
    })),
    contactMessages: [],
    adminUser: {
      id: 1,
      email: initialEmail.toLowerCase(),
      passwordHash: hashPassword(initialPassword),
      updatedAt: now,
    },
  };
}

async function readLocalStore(): Promise<LocalStore> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf-8");
    return JSON.parse(raw) as LocalStore;
  } catch {
    const initial = createInitialLocalStore();
    await writeLocalStore(initial);
    return initial;
  }
}

async function writeLocalStore(store: LocalStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

function nextId(items: Array<{ id: number }>): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

// ============================================================
// PROFIL
// ============================================================

export async function getSiteProfile(): Promise<SiteProfile> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    return store.profile;
  }

  const rows = await db.select().from(siteProfile).limit(1);
  if (rows.length > 0) return rows[0];

  const inserted = await db
    .insert(siteProfile)
    .values(DEFAULT_PROFILE)
    .returning();
  return inserted[0];
}

export async function updateSiteProfile(
  data: Partial<Omit<SiteProfile, "id" | "updatedAt">>
): Promise<SiteProfile> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    store.profile = { ...store.profile, ...data, updatedAt: new Date() };
    await writeLocalStore(store);
    return store.profile;
  }

  const current = await getSiteProfile();
  const updated = await db
    .update(siteProfile)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(siteProfile.id, current.id))
    .returning();
  return updated[0];
}

// ============================================================
// PROJETS
// ============================================================

export async function getProjects(options?: {
  onlyPublished?: boolean;
}): Promise<Project[]> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const list = options?.onlyPublished
      ? store.projects.filter((p) => p.published)
      : store.projects;
    return [...list].sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
  }

  const rows = options?.onlyPublished
    ? await db
        .select()
        .from(projects)
        .where(eq(projects.published, true))
        .orderBy(asc(projects.sortOrder), asc(projects.id))
    : await db
        .select()
        .from(projects)
        .orderBy(asc(projects.sortOrder), asc(projects.id));

  return rows;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    return store.projects.find((p) => p.slug === slug) ?? null;
  }

  const rows = await db
    .select()
    .from(projects)
    .where(eq(projects.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function createProject(
  data: Omit<Project, "id" | "createdAt" | "updatedAt">
): Promise<Project> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const now = new Date();
    const created: Project = {
      id: nextId(store.projects),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    store.projects.push(created);
    await writeLocalStore(store);
    return created;
  }

  const inserted = await db.insert(projects).values(data).returning();
  return inserted[0];
}

export async function updateProject(
  id: number,
  data: Partial<Omit<Project, "id" | "createdAt" | "updatedAt">>
): Promise<Project | null> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const idx = store.projects.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    store.projects[idx] = {
      ...store.projects[idx],
      ...data,
      updatedAt: new Date(),
    };
    await writeLocalStore(store);
    return store.projects[idx];
  }

  const updated = await db
    .update(projects)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(projects.id, id))
    .returning();
  return updated[0] ?? null;
}

export async function deleteProject(id: number): Promise<void> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    store.projects = store.projects.filter((p) => p.id !== id);
    await writeLocalStore(store);
    return;
  }

  await db.delete(projects).where(eq(projects.id, id));
}

// ============================================================
// COMPÉTENCES
// ============================================================

export async function getSkills(): Promise<Skill[]> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    return [...store.skills].sort(
      (a, b) => a.sortOrder - b.sortOrder || a.id - b.id
    );
  }

  return db
    .select()
    .from(skills)
    .orderBy(asc(skills.sortOrder), asc(skills.id));
}

export async function createSkill(data: Omit<Skill, "id">): Promise<Skill> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const created: Skill = { id: nextId(store.skills), ...data };
    store.skills.push(created);
    await writeLocalStore(store);
    return created;
  }
  const inserted = await db.insert(skills).values(data).returning();
  return inserted[0];
}

export async function updateSkill(
  id: number,
  data: Partial<Omit<Skill, "id">>
): Promise<Skill | null> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const idx = store.skills.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    store.skills[idx] = { ...store.skills[idx], ...data };
    await writeLocalStore(store);
    return store.skills[idx];
  }
  const updated = await db
    .update(skills)
    .set(data)
    .where(eq(skills.id, id))
    .returning();
  return updated[0] ?? null;
}

export async function deleteSkill(id: number): Promise<void> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    store.skills = store.skills.filter((s) => s.id !== id);
    await writeLocalStore(store);
    return;
  }
  await db.delete(skills).where(eq(skills.id, id));
}

// ============================================================
// EXPÉRIENCES
// ============================================================

export async function getExperiences(): Promise<Experience[]> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    return [...store.experiences].sort(
      (a, b) => a.sortOrder - b.sortOrder || a.id - b.id
    );
  }

  return db
    .select()
    .from(experiences)
    .orderBy(asc(experiences.sortOrder), asc(experiences.id));
}

export async function createExperience(
  data: Omit<Experience, "id">
): Promise<Experience> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const created: Experience = { id: nextId(store.experiences), ...data };
    store.experiences.push(created);
    await writeLocalStore(store);
    return created;
  }
  const inserted = await db.insert(experiences).values(data).returning();
  return inserted[0];
}

export async function updateExperience(
  id: number,
  data: Partial<Omit<Experience, "id">>
): Promise<Experience | null> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const idx = store.experiences.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    store.experiences[idx] = { ...store.experiences[idx], ...data };
    await writeLocalStore(store);
    return store.experiences[idx];
  }
  const updated = await db
    .update(experiences)
    .set(data)
    .where(eq(experiences.id, id))
    .returning();
  return updated[0] ?? null;
}

export async function deleteExperience(id: number): Promise<void> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    store.experiences = store.experiences.filter((e) => e.id !== id);
    await writeLocalStore(store);
    return;
  }
  await db.delete(experiences).where(eq(experiences.id, id));
}

// ============================================================
// FORMATIONS & CERTIFICATIONS
// ============================================================

export async function getEducationCertifications(): Promise<
  EducationCertification[]
> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    return [...store.educationCertifications].sort(
      (a, b) => a.sortOrder - b.sortOrder || a.id - b.id
    );
  }

  return db
    .select()
    .from(educationCertifications)
    .orderBy(
      asc(educationCertifications.sortOrder),
      asc(educationCertifications.id)
    );
}

export async function createEducationCertification(
  data: Omit<EducationCertification, "id">
): Promise<EducationCertification> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const created: EducationCertification = {
      id: nextId(store.educationCertifications),
      ...data,
    };
    store.educationCertifications.push(created);
    await writeLocalStore(store);
    return created;
  }
  const inserted = await db
    .insert(educationCertifications)
    .values(data)
    .returning();
  return inserted[0];
}

export async function updateEducationCertification(
  id: number,
  data: Partial<Omit<EducationCertification, "id">>
): Promise<EducationCertification | null> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const idx = store.educationCertifications.findIndex((ec) => ec.id === id);
    if (idx === -1) return null;
    store.educationCertifications[idx] = {
      ...store.educationCertifications[idx],
      ...data,
    };
    await writeLocalStore(store);
    return store.educationCertifications[idx];
  }
  const updated = await db
    .update(educationCertifications)
    .set(data)
    .where(eq(educationCertifications.id, id))
    .returning();
  return updated[0] ?? null;
}

export async function deleteEducationCertification(id: number): Promise<void> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    store.educationCertifications = store.educationCertifications.filter(
      (ec) => ec.id !== id
    );
    await writeLocalStore(store);
    return;
  }
  await db
    .delete(educationCertifications)
    .where(eq(educationCertifications.id, id));
}

// ============================================================
// MESSAGES DE CONTACT
// ============================================================

export async function getContactMessages(): Promise<ContactMessage[]> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    return [...store.contactMessages].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return db
    .select()
    .from(contactMessages)
    .orderBy(desc(contactMessages.createdAt));
}

export async function createContactMessage(
  data: Omit<ContactMessage, "id" | "isRead" | "createdAt">
): Promise<ContactMessage> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const created: ContactMessage = {
      id: nextId(store.contactMessages),
      ...data,
      isRead: false,
      createdAt: new Date(),
    };
    store.contactMessages.unshift(created);
    await writeLocalStore(store);
    return created;
  }

  const inserted = await db.insert(contactMessages).values(data).returning();
  return inserted[0];
}

export async function markMessageRead(
  id: number,
  isRead: boolean
): Promise<void> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    const msg = store.contactMessages.find((m) => m.id === id);
    if (msg) {
      msg.isRead = isRead;
      await writeLocalStore(store);
    }
    return;
  }

  await db
    .update(contactMessages)
    .set({ isRead })
    .where(eq(contactMessages.id, id));
}

export async function deleteContactMessage(id: number): Promise<void> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    store.contactMessages = store.contactMessages.filter((m) => m.id !== id);
    await writeLocalStore(store);
    return;
  }

  await db.delete(contactMessages).where(eq(contactMessages.id, id));
}

// ============================================================
// ADMINISTRATEUR (COMPTE UNIQUE)
// ============================================================

export async function getOrInitAdminUser(): Promise<AdminUser> {
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    return store.adminUser;
  }

  const rows = await db.select().from(adminUsers).limit(1);
  if (rows.length > 0) return rows[0];

  const email = (
    process.env.ADMIN_EMAIL || "bassamardoche@gmail.com"
  ).toLowerCase();
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD || "ChangeMe2026!";

  const inserted = await db
    .insert(adminUsers)
    .values({
      email,
      passwordHash: hashPassword(initialPassword),
    })
    .returning();
  return inserted[0];
}

export async function updateAdminPassword(newPassword: string): Promise<void> {
  const newHash = hashPassword(newPassword);
  const db = getDb();
  if (!db) {
    const store = await readLocalStore();
    store.adminUser = {
      ...store.adminUser,
      passwordHash: newHash,
      updatedAt: new Date(),
    };
    await writeLocalStore(store);
    return;
  }

  const current = await getOrInitAdminUser();
  await db
    .update(adminUsers)
    .set({ passwordHash: newHash, updatedAt: new Date() })
    .where(eq(adminUsers.id, current.id));
}
