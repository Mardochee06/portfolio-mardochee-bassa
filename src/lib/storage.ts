import { put } from "@vercel/blob";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
]);
const ALLOWED_DOC_TYPES = new Set(["application/pdf"]);
const MAX_FILE_SIZE_BYTES = 6 * 1024 * 1024; // 6 Mo

export function isVercelBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export async function uploadAssetFile(
  file: File,
  folder: "images" | "projects" | "cv" | "documents"
): Promise<{ url: string; storage: "vercel-blob" | "local" }> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Fichier trop volumineux (maximum 6 Mo).");
  }

  const isDocFolder = folder === "cv" || folder === "documents";
  const allowed = isDocFolder
    ? new Set([...ALLOWED_DOC_TYPES, ...ALLOWED_IMAGE_TYPES])
    : ALLOWED_IMAGE_TYPES;

  if (!allowed.has(file.type)) {
    throw new Error(
      isDocFolder
        ? "Format non autorisé. Utilisez un fichier PDF ou une image (PNG, JPG, WebP)."
        : "Format d'image non autorisé. Utilisez PNG, JPG, WebP ou AVIF."
    );
  }

  const ext = getExtension(file.name, file.type);
  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 40);
  const uniqueName = `${safeBase || "fichier"}-${crypto.randomBytes(4).toString("hex")}.${ext}`;

  if (isVercelBlobConfigured()) {
    const blob = await put(`${folder}/${uniqueName}`, file, {
      access: "public",
      addRandomSuffix: false,
    });
    return { url: blob.url, storage: "vercel-blob" };
  }

  // Fallback local pour le développement sans BLOB_READ_WRITE_TOKEN
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
  await fs.mkdir(uploadDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadDir, uniqueName), buffer);

  return {
    url: `/uploads/${folder}/${uniqueName}`,
    storage: "local",
  };
}

function getExtension(filename: string, mime: string): string {
  const fromMime: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/avif": "avif",
    "application/pdf": "pdf",
  };
  if (fromMime[mime]) return fromMime[mime];
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop()!.toLowerCase() : "bin";
}
