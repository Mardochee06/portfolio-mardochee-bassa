import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { createContactMessage, getSiteProfile } from "@/lib/data";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Veuillez renseigner votre nom.").max(120),
  email: z.string().trim().email("Adresse e-mail invalide.").max(160),
  projectType: z.string().trim().min(2).max(80).default("Projet freelance"),
  subject: z.string().trim().min(3, "Veuillez indiquer un objet.").max(160),
  message: z
    .string()
    .trim()
    .min(15, "Votre message est trop court (15 caractères minimum).")
    .max(4000),
  website: z.string().optional(), // honeypot anti-spam
});

const ipRateMap = new Map<string, { count: number; resetAt: number }>();

function checkContactRate(ip: string): boolean {
  const now = Date.now();
  const entry = ipRateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRateMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (!checkContactRate(ip)) {
      return NextResponse.json(
        {
          error:
            "Trop de messages envoyés récemment. Veuillez patienter quelques minutes.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Veuillez vérifier les champs du formulaire.",
        },
        { status: 400 }
      );
    }

    // Honeypot : si rempli par un bot, on retourne succès silencieusement
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const saved = await createContactMessage({
      name: parsed.data.name,
      email: parsed.data.email,
      projectType: parsed.data.projectType,
      subject: parsed.data.subject,
      message: parsed.data.message,
    });

    // Envoi par Resend si configuré
    const resendKey = process.env.RESEND_API_KEY?.trim();
    let emailSent = false;
    if (resendKey) {
      try {
        const profile = await getSiteProfile();
        const resend = new Resend(resendKey);
        const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;
        const fromEmail =
          process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

        await resend.emails.send({
          from: fromEmail,
          to: [toEmail],
          replyTo: parsed.data.email,
          subject: `[Portfolio] ${parsed.data.projectType} — ${parsed.data.subject}`,
          text: [
            `Nouveau message depuis votre portfolio`,
            ``,
            `Nom : ${parsed.data.name}`,
            `E-mail : ${parsed.data.email}`,
            `Type : ${parsed.data.projectType}`,
            `Objet : ${parsed.data.subject}`,
            ``,
            `Message :`,
            parsed.data.message,
          ].join("\n"),
        });
        emailSent = true;
      } catch (mailErr) {
        console.error("Resend error (message déjà sauvé en BDD) :", mailErr);
      }
    }

    return NextResponse.json({
      ok: true,
      id: saved.id,
      emailSent,
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Impossible d'envoyer votre message pour le moment." },
      { status: 500 }
    );
  }
}
