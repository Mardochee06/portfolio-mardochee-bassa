import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdminSession, verifyPassword } from "@/lib/auth";
import { getOrInitAdminUser, updateAdminPassword } from "@/lib/data";

const schema = z.object({
  currentPassword: z.string().min(4),
  newPassword: z
    .string()
    .min(8, "Le nouveau mot de passe doit contenir au moins 8 caractères."),
});

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Données invalides." },
      { status: 400 }
    );
  }

  const admin = await getOrInitAdminUser();
  if (!verifyPassword(parsed.data.currentPassword, admin.passwordHash)) {
    return NextResponse.json(
      { error: "Mot de passe actuel incorrect." },
      { status: 400 }
    );
  }

  await updateAdminPassword(parsed.data.newPassword);
  return NextResponse.json({ ok: true });
}
