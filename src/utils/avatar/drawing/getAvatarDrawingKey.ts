import type { AvatarConfig } from "@/types/avatar";

// The key a drawn avatar is memoised by: its disc, style, symbol, preset,
// parts and colours, the same whatever order the parts and colours come in.
export const getAvatarDrawingKey = (
  { style, symbol, preset, parts, colors }: AvatarConfig,
  disc: string,
) =>
  JSON.stringify([
    disc,
    style,
    symbol,
    preset,
    Object.entries(parts).sort(([a], [b]) => a.localeCompare(b)),
    Object.entries(colors).sort(([a], [b]) => a.localeCompare(b)),
  ]);
