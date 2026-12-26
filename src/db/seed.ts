import { config } from "dotenv";
config({ path: ".env.local" });
config();
import { getDb } from "./index";
import {
  siteProfile,
  projects,
  skills,
  experiences,
  educationCertifications,
  adminUsers,
} from "./schema";
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCES,
  DEFAULT_EDUCATION_CERTIFICATIONS,
} from "../lib/defaults";
import { hashPassword } from "../lib/auth";

async function seed() {
  const db = getDb();
  if (!db) {
    console.error(
      "DATABASE_URL n'est pas configuré. Renseignez votre URL Neon dans .env.local avant d'exécuter npm run db:seed."
    );
    process.exit(1);
  }

  console.log("Initialisation de la base Neon PostgreSQL...");

  const existingProfile = await db.select().from(siteProfile).limit(1);
  if (existingProfile.length === 0) {
    await db.insert(siteProfile).values(DEFAULT_PROFILE);
    console.log("✓ Profil initial créé");
  }

  const existingProjects = await db.select().from(projects).limit(1);
  if (existingProjects.length === 0) {
    await db.insert(projects).values(DEFAULT_PROJECTS);
    console.log(`✓ ${DEFAULT_PROJECTS.length} projets initiaux créés`);
  }

  const existingSkills = await db.select().from(skills).limit(1);
  if (existingSkills.length === 0) {
    await db.insert(skills).values(DEFAULT_SKILLS);
    console.log(`✓ ${DEFAULT_SKILLS.length} compétences créées`);
  }

  const existingExp = await db.select().from(experiences).limit(1);
  if (existingExp.length === 0) {
    await db.insert(experiences).values(DEFAULT_EXPERIENCES);
    console.log(`✓ ${DEFAULT_EXPERIENCES.length} expériences créées`);
  }

  const existingEdu = await db.select().from(educationCertifications).limit(1);
  if (existingEdu.length === 0) {
    await db
      .insert(educationCertifications)
      .values(DEFAULT_EDUCATION_CERTIFICATIONS);
    console.log(
      `✓ ${DEFAULT_EDUCATION_CERTIFICATIONS.length} formations et certifications créées`
    );
  }

  const existingAdmin = await db.select().from(adminUsers).limit(1);
  if (existingAdmin.length === 0) {
    const email = (
      process.env.ADMIN_EMAIL || "bassamardoche@gmail.com"
    ).toLowerCase();
    const initialPassword =
      process.env.ADMIN_INITIAL_PASSWORD || "ChangeMe2026!";
    await db.insert(adminUsers).values({
      email,
      passwordHash: hashPassword(initialPassword),
    });
    console.log(`✓ Compte administrateur unique créé (${email})`);
  }

  console.log("Seed terminé avec succès.");
}

seed().catch((err) => {
  console.error("Erreur lors du seed :", err);
  process.exit(1);
});
