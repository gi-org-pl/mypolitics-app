export interface ImageRules {
  types: readonly string[]; // accepted MIME types, e.g. image/jpeg, image/png
  maxBytes?: number;
  width: number; // the size the image must have, in pixels
  height: number;
}

export type ImageDropError = "type" | "size" | "dimensions" | "unreadable";

export interface ImageDropProps {
  label: string; // "Baner (opcjonalnie)"
  requirements: string; // "JPG lub PNG · 1200 × 630 px · do 2 MB", shown inside the field
  rules: ImageRules;
  previewUrl?: string; // the image chosen before
  onFile: (file: File, size: { width: number; height: number }) => void; // a file that passed the rules
  onRemove?: () => void;
  readSize?: (file: File) => Promise<{ width: number; height: number }>; // injected in tests
}
