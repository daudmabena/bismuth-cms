import type { StorageProvider, StoredObject, UploadInput } from "./types";

/**
 * Placeholder for an S3-compatible provider (AWS S3, R2, MinIO, etc.).
 * Swap in by setting STORAGE_PROVIDER=s3 and wiring env credentials.
 */
export class S3StorageProvider implements StorageProvider {
  async upload(_input: UploadInput): Promise<StoredObject> {
    throw new Error(
      "S3 storage is not configured. Set S3_BUCKET, S3_REGION, and credentials, then implement the client wrapper."
    );
  }

  async delete(_path: string): Promise<void> {
    throw new Error("S3 storage is not configured.");
  }

  getPublicUrl(path: string): string {
    const base = process.env.S3_PUBLIC_BASE_URL;
    if (!base) {
      throw new Error("S3_PUBLIC_BASE_URL is required for S3 public URLs.");
    }
    return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
  }
}
