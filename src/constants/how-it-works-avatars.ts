import type { AvatarValue } from "@/types/avatar";

// The avatars of the example quiz, by orientation: emblems for the sides of
// its axes, invented figures for its characters.
export const HOLIDAY_AVATARS: Readonly<Record<string, AvatarValue>> = {
  mountains: {
    kind: "drawing",
    config: {
      style: "05",
      symbol: "fa-mountain",
      preset: "m",
      parts: {},
      colors: {},
    },
  },
  sea: {
    kind: "drawing",
    config: {
      style: "05",
      symbol: "fa-ship",
      preset: "m",
      parts: {},
      colors: {},
    },
  },
  calm: {
    kind: "drawing",
    config: {
      style: "05",
      symbol: "fa-couch",
      preset: "m",
      parts: {},
      colors: {},
    },
  },
  adventure: {
    kind: "drawing",
    config: {
      style: "05",
      symbol: "fa-compass",
      preset: "m",
      parts: {},
      colors: {},
    },
  },
  climber: {
    kind: "drawing",
    config: {
      style: "01",
      symbol: "fa-mountain-sun",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "ponytail",
        top: "overshirt",
      },
      colors: { skin: "skin2", hair: "brown", clothing: "cream" },
    },
  },
  shepherd: {
    kind: "drawing",
    config: {
      style: "01",
      symbol: "fa-campground",
      preset: "m",
      parts: {
        face: "square",
        mouth: "neutral",
        hair: "sidePart",
        facialHair: "beard",
        top: "folk",
      },
      colors: { skin: "skin3", hair: "grey", clothing: "white" },
    },
  },
  sailor: {
    kind: "drawing",
    config: {
      style: "01",
      symbol: "anchor",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "fringe",
        hairBack: "bob",
        top: "sweater",
      },
      colors: { skin: "skin1", hair: "blonde", clothing: "navy" },
    },
  },
  sunbather: {
    kind: "drawing",
    config: {
      style: "01",
      symbol: "fa-umbrella-beach",
      preset: "m",
      parts: { face: "oval", mouth: "smile", hair: "crop", top: "tee" },
      colors: { skin: "skin3", hair: "dark", clothing: "turquoise" },
    },
  },
};
