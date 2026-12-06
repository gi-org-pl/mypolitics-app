import type { AvatarPreset } from "@/types/avatar";

// The two starting points, male and female: neutral faces of the same proportions
// and expression, in a green tee. Choosing one applies its parts and colours.
export const AVATAR_PRESETS: Readonly<
  Record<
    AvatarPreset,
    { parts: Record<string, string>; colors: Record<string, string> }
  >
> = {
  m: {
    parts: {
      face: "oval",
      mouth: "smile",
      hair: "crop",
      facialHair: "stubble",
      top: "tee",
    },
    colors: { skin: "skin2", hair: "darkBlonde", clothing: "greenTee" },
  },
  f: {
    parts: {
      face: "oval",
      mouth: "smile",
      hairFront: "pixie",
      hairBack: "pixie",
      top: "tee",
    },
    colors: { skin: "skin3", hair: "brown", clothing: "greenTee" },
  },
};

export const DEFAULT_AVATAR_PRESET: AvatarPreset = "m";
