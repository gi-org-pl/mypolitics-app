import type { ImageDropError, ImageRules } from "../ImageDrop.types";

// Whether a chosen file can be the image of this field: its type, its size
// in bytes, then its size in pixels. The first rule it breaks is the error.
export const checkImageFile = async (
  file: File,
  rules: ImageRules,
  readSize: (file: File) => Promise<{ width: number; height: number }>,
): Promise<
  | { ok: true; size: { width: number; height: number } }
  | { ok: false; error: ImageDropError }
> => {
  if (!rules.types.includes(file.type)) return { ok: false, error: "type" };
  if (rules.maxBytes !== undefined && file.size > rules.maxBytes)
    return { ok: false, error: "size" };

  try {
    const size = await readSize(file);

    return size.width === rules.width && size.height === rules.height
      ? { ok: true, size }
      : { ok: false, error: "dimensions" };
  } catch {
    return { ok: false, error: "unreadable" };
  }
};
