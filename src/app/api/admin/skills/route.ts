import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createSkill, deleteSkill, getSkills, updateSkill } from "@/lib/data";

const skillSchema = z.object({
  id: z.number().int().optional(),
  name: z.string().min(1, "Nom requis."),
  category: z.string().min(1, "Catégorie requise."),
  level: z.enum(["maitrise", "utilise"]).default("maitrise"),
  sortOrder: z.number().int().default(0),
});

export async function GET() {
  return NextResponse.json(await getSkills());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = skillSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Données invalides." },
      { status: 400 }
    );
  }
  const { id: _ignored, ...data } = parsed.data;
  const created = await createSkill(data);
  revalidatePath("/");
  revalidatePath("/a-propos");
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const parsed = skillSchema.extend({ id: z.number().int() }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const { id, ...data } = parsed.data;
  const updated = await updateSkill(id, data);
  revalidatePath("/");
  revalidatePath("/a-propos");
  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "ID invalide." }, { status: 400 });
  }
  await deleteSkill(id);
  revalidatePath("/");
  revalidatePath("/a-propos");
  return NextResponse.json({ ok: true });
}
