export interface ImageRules {
  types: readonly string[]; // accepted MIME types, e.g. image/jpeg, image/png
  maxBytes?: number;
  width: number; // the size the image must have, in pixels
  height: number;
}

// What was wrong with a file, with what was found where it helps to say it.
export type ImageDropError =
  | { code: "type" }
  | { code: "size"; bytes: number }
  | { code: "dimensions"; width: number; height: number }
  | { code: "unreadable" };

export interface ImageDropProps {
  label: string; // "Baner (opcjonalnie)"
  shape?: "wide" | "square"; // wide: 336 px, for the banner; square: 200 px, for the logo
  requirements: string; // "JPG lub PNG · 1200 × 630 px · do 2 MB", shown inside the field
  rules: ImageRules;
  previewUrl?: string; // the image chosen before
  onFile: (file: File, size: { width: number; height: number }) => void; // a file that passed the rules
  onRemove?: () => void;
  readSize?: (file: File) => Promise<{ width: number; height: number }>; // injected in tests
}
