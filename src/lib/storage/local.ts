import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { StorageProvider, StoredObject, UploadInput } from "./types";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

function sanitizeFileName(fileName: string): string {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
}

function extensionFromFileName(fileName: string): string {
  const ext = path.extname(fileName).replace(/^\./, "");
  return ext || "bin";
}

export class LocalStorageProvider implements StorageProvider {
  async upload(input: UploadInput): Promise<StoredObject> {
    const safeName = sanitizeFileName(input.fileName);
    const extension = extensionFromFileName(safeName);
    const storedName = `${randomUUID()}-${safeName}`;
    const relativeDir = path.posix.join("uploads", input.siteSlug);
    const relativePath = path.posix.join(relativeDir, storedName);
    const absoluteDir = path.join(UPLOAD_ROOT, input.siteSlug);
    const absolutePath = path.join(absoluteDir, storedName);

    await mkdir(absoluteDir, { recursive: true });
    await writeFile(absolutePath, input.data);

    return {
      path: `/${relativePath}`,
      publicUrl: `/${relativePath}`,
      fileName: safeName,
      mimeType: input.mimeType,
      fileSize: input.data.byteLength,
      extension,
    };
  }

  async delete(storagePath: string): Promise<void> {
    const normalized = storagePath.startsWith("/")
      ? storagePath.slice(1)
      : storagePath;
    const absolutePath = path.join(process.cwd(), "public", normalized);
    await unlink(absolutePath);
  }

  getPublicUrl(storagePath: string): string {
    return storagePath.startsWith("/") ? storagePath : `/${storagePath}`;
  }
}
