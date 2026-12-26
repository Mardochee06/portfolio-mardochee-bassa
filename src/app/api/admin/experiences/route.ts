import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  createExperience,
  deleteExperience,
  getExperiences,
  updateExperience,
} from "@/lib/data";

const expSchema = z.object({
  id: z.number().int().optional(),
  role: z.string().min(2),
  company: z.string().min(2),
  period: z.string().min(2),
  location: z.string().default(""),
  description: z.string().min(5),
  highlights: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  sortOrder: z.number().int().default(0),
});

export async function GET() {
  return NextResponse.json(await getExperiences());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = expSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const { id: _ignored, ...data } = parsed.data;
  const created = await createExperience(data);
  revalidatePath("/");
  revalidatePath("/parcours");
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const parsed = expSchema.extend({ id: z.number().int() }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const { id, ...data } = parsed.data;
  const updated = await updateExperience(id, data);
  revalidatePath("/");
  revalidatePath("/parcours");
  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "ID invalide." }, { status: 400 });
  }
  await deleteExperience(id);
  revalidatePath("/");
  revalidatePath("/parcours");
  return NextResponse.json({ ok: true });
}
