import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createProject, getProjects } from "@/lib/data";
import { slugify } from "@/lib/utils";

const projectSchema = z.object({
  title: z.string().min(2, "Titre requis."),
  slug: z.string().optional(),
  subtitle: z.string().min(2, "Sous-titre requis."),
  category: z.string().min(2).default("Web"),
  accentColor: z.string().default("#0D6E5C"),
  problem: z.string().min(5, "Décrivez le problème traité."),
  objectives: z.string().min(5, "Décrivez les objectifs."),
  features: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  status: z
    .enum(["en_production", "termine", "en_developpement"])
    .default("en_developpement"),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  demoUrl: z.string().default(""),
  githubUrl: z.string().default(""),
  coverImageUrl: z.string().default(""),
  screenshots: z
    .array(z.object({ url: z.string(), caption: z.string().default("") }))
    .default([]),
  year: z.string().default("2026"),
  clientOrContext: z.string().default(""),
  sortOrder: z.number().int().default(0),
});

export async function GET() {
  const list = await getProjects();
  return NextResponse.json(list);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Données invalides." },
        { status: 400 }
      );
    }

    const slug = parsed.data.slug?.trim()
      ? slugify(parsed.data.slug)
      : slugify(parsed.data.title);

    const created = await createProject({
      ...parsed.data,
      slug,
    });

    revalidatePath("/");
    revalidatePath("/projets");
    revalidatePath(`/projets/${created.slug}`);

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json(
      { error: "Impossible de créer le projet (le slug existe peut-être déjà)." },
      { status: 400 }
    );
  }
}
