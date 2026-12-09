import { ORIENTATION_PALETTE, PALETTE_ID_PATTERN } from "@/constants/color";

// The palette id an orientation's colour stands for: a palette id itself
// (a number or its text), or a hex colour that is exactly one of the
// palette's, in any case. Another colour, or an unknown id, has none.
export const toPaletteId = (
  color?: string | number | null,
): number | undefined => {
  const written = typeof color === "number" ? String(color) : color?.trim();

  if (!written) {
    return undefined;
  }

  if (PALETTE_ID_PATTERN.test(written)) {
    const id = Number(written);

    return id <= ORIENTATION_PALETTE.length ? id : undefined;
  }

  const index = ORIENTATION_PALETTE.findIndex(
    (hex) => hex.toLowerCase() === written.toLowerCase(),
  );

  return index === -1 ? undefined : index + 1;
};
