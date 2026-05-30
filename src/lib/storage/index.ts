import { LocalStorageProvider } from "./local";
import { S3StorageProvider } from "./s3";
import type { StorageProvider } from "./types";

let provider: StorageProvider | undefined;

export function getStorageProvider(): StorageProvider {
  if (provider) return provider;

  const driver = process.env.STORAGE_PROVIDER ?? "local";

  provider =
    driver === "s3" ? new S3StorageProvider() : new LocalStorageProvider();

  return provider;
}

export type { StorageProvider, StoredObject, UploadInput } from "./types";
