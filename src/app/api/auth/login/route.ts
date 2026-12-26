import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getOrInitAdminUser } from "@/lib/data";
import {
  checkLoginRateLimit,
  createAdminSession,
  resetLoginRateLimit,
  setAdminSessionCookie,
  verifyPassword,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  password: z.string().min(4, "Mot de passe requis."),
});

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rate = checkLoginRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Trop de tentatives. Réessayez dans ${Math.ceil(rate.retryAfterSeconds / 60)} minute(s).`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Données invalides." },
        { status: 400 }
      );
    }

    const admin = await getOrInitAdminUser();
    const emailMatch =
      parsed.data.email.trim().toLowerCase() === admin.email.toLowerCase();
    const passwordMatch = verifyPassword(
      parsed.data.password,
      admin.passwordHash
    );

    if (!emailMatch || !passwordMatch) {
      return NextResponse.json(
        { error: "Identifiants incorrects." },
        { status: 401 }
      );
    }

    resetLoginRateLimit(ip);
    const token = await createAdminSession(admin.email);
    await setAdminSessionCookie(token);

    return NextResponse.json({ ok: true, email: admin.email });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Erreur serveur lors de la connexion." },
      { status: 500 }
    );
  }
}
