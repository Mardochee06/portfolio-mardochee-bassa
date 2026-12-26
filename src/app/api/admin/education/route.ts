import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  createEducationCertification,
  deleteEducationCertification,
  getEducationCertifications,
  updateEducationCertification,
} from "@/lib/data";

const eduSchema = z.object({
  id: z.number().int().optional(),
  type: z.enum(["formation", "certification"]).default("certification"),
  title: z.string().min(2),
  organization: z.string().min(2),
  dateLabel: z.string().min(1),
  details: z.string().default(""),
  credentialUrl: z.string().default(""),
  sortOrder: z.number().int().default(0),
});

export async function GET() {
  return NextResponse.json(await getEducationCertifications());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = eduSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const { id: _ignored, ...data } = parsed.data;
  const created = await createEducationCertification(data);
  revalidatePath("/parcours");
  revalidatePath("/a-propos");
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const parsed = eduSchema.extend({ id: z.number().int() }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const { id, ...data } = parsed.data;
  const updated = await updateEducationCertification(id, data);
  revalidatePath("/parcours");
  revalidatePath("/a-propos");
  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "ID invalide." }, { status: 400 });
  }
  await deleteEducationCertification(id);
  revalidatePath("/parcours");
  revalidatePath("/a-propos");
  return NextResponse.json({ ok: true });
}
