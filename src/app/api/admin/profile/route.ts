import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSiteProfile, updateSiteProfile } from "@/lib/data";

const profileSchema = z.object({
  fullName: z.string().min(2),
  displayName: z.string().min(2),
  roleTitle: z.string().min(2),
  tagline: z.string().min(5),
  shortBio: z.string().min(10),
  longBio: z.string().min(10),
  vision: z.string().min(5),
  location: z.string().min(2),
  availabilityText: z.string().min(2),
  availableForWork: z.boolean(),
  avatarUrl: z.string().min(1),
  cvUrl: z.string().default(""),
  email: z.string().email(),
  phone: z.string().min(4),
  whatsappNumber: z.string().min(4),
  githubUrl: z.string().default(""),
  linkedinUrl: z.string().default(""),
  externalLinks: z
    .array(z.object({ label: z.string().min(1), url: z.string().url() }))
    .default([]),
});

export async function GET() {
  const profile = await getSiteProfile();
  return NextResponse.json(profile);
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Données invalides." },
        { status: 400 }
      );
    }

    const updated = await updateSiteProfile(parsed.data);
    revalidatePath("/");
    revalidatePath("/a-propos");
    revalidatePath("/projets");
    revalidatePath("/parcours");
    revalidatePath("/contact");

    return NextResponse.json(updated);
  } catch (err) {
    console.error("Profile update error:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
