import type { ResultsHeaderSurface } from "./ResultsHeader.types";

export const SURFACE_CLASS_NAMES: Record<ResultsHeaderSurface, string> = {
  ash: "bg-gi-ash",
  white: "rounded-3xl border border-gi-primary/25 bg-white",
};

// The name is drawn at 24 px as long as its longest word fits in one line,
// and smaller - down to 16 px - when it does not, so that a word is not cut
// in the middle. The room for a line is the header's width less the two
// paddings, the ring and the gap (113 px); a letter of the bold face is
// counted as 0.6 em, which keeps words of up to 12 letters at 24 px in a
// header of 288 px.
export const NAME_SIZE_CLASS_NAME =
  "text-[length:clamp(1rem,calc((100cqw_-_113px)_/_(var(--name-letters)_*_0.6)),1.5rem)]";

// In the wide layout the extras take up to half of the row: the room for a
// line is half of the header's width less 115 px.
export const NAME_SIZE_BESIDE_EXTRAS_CLASS_NAME =
  "@xl:text-[length:clamp(1rem,calc((50cqw_-_115px)_/_(var(--name-letters)_*_0.6)),1.5rem)]";
