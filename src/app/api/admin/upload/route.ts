import { NextResponse, type NextRequest } from "next/server";
import { uploadAssetFile } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "images");
    const folder = (
      ["images", "projects", "cv", "documents"].includes(folderRaw)
        ? folderRaw
        : "images"
    ) as "images" | "projects" | "cv" | "documents";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Aucun fichier reçu." },
        { status: 400 }
      );
    }

    const result = await uploadAssetFile(file, folder);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur lors du téléversement.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
