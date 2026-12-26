import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { deleteProject, updateProject } from "@/lib/data";
import { slugify } from "@/lib/utils";

const updateSchema = z.object({
  title: z.string().min(2).optional(),
  slug: z.string().optional(),
  subtitle: z.string().min(2).optional(),
  category: z.string().optional(),
  accentColor: z.string().optional(),
  problem: z.string().optional(),
  objectives: z.string().optional(),
  features: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
  status: z.enum(["en_production", "termine", "en_developpement"]).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  demoUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  coverImageUrl: z.string().optional(),
  screenshots: z
    .array(z.object({ url: z.string(), caption: z.string().default("") }))
    .optional(),
  year: z.string().optional(),
  clientOrContext: z.string().optional(),
  sortOrder: z.number().int().optional(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) {
      return NextResponse.json({ error: "ID invalide." }, { status: 400 });
    }

    const body = await request.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Données invalides." },
        { status: 400 }
      );
    }

    const payload = {
      ...parsed.data,
      ...(parsed.data.slug ? { slug: slugify(parsed.data.slug) } : {}),
    };

    const updated = await updateProject(numericId, payload);
    if (!updated) {
      return NextResponse.json({ error: "Projet introuvable." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/projets");
    revalidatePath(`/projets/${updated.slug}`);

    return NextResponse.json(updated);
  } catch (err) {
    console.error("Update project error:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId)) {
    return NextResponse.json({ error: "ID invalide." }, { status: 400 });
  }

  await deleteProject(numericId);
  revalidatePath("/");
  revalidatePath("/projets");
  return NextResponse.json({ ok: true });
}
