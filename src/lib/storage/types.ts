export type UploadInput = {
  siteSlug: string;
  fileName: string;
  mimeType: string;
  data: Buffer;
};

export type StoredObject = {
  path: string;
  publicUrl: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  extension: string;
};

export interface StorageProvider {
  upload(input: UploadInput): Promise<StoredObject>;
  delete(path: string): Promise<void>;
  getPublicUrl(path: string): string;
}
