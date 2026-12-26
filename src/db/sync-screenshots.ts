import { config } from "dotenv";
config({ path: ".env.local" });
config();
import { eq } from "drizzle-orm";
import { getDb } from "./index";
import { projects } from "./schema";
import { DEFAULT_PROJECTS } from "../lib/defaults";

async function syncScreenshots() {
  const db = getDb();
  if (!db) {
    console.error("DATABASE_URL manquant.");
    process.exit(1);
  }

  for (const item of DEFAULT_PROJECTS) {
    if (!item.coverImageUrl && item.screenshots.length === 0) continue;
    await db
      .update(projects)
      .set({
        coverImageUrl: item.coverImageUrl,
        screenshots: item.screenshots,
        updatedAt: new Date(),
      })
      .where(eq(projects.slug, item.slug));
    console.log(
      `✓ ${item.title} : couverture + ${item.screenshots.length} captures synchronisées dans Neon`
    );
  }
}

syncScreenshots().catch((err) => {
  console.error(err);
  process.exit(1);
});
