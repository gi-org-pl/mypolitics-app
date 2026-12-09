import type { AvatarRegistryKind } from "@/types/avatar";

// The avatar string: `<version>;<kind>(;<key>:<value>)*`, every part a
// number, at most 256 characters. This registry is the only place the
// numbers are given; the avatar keys of the editor and the drawing keep
// their own ids, and reading and writing go through these tables.
//
// The registry is append-only. A new kind, key or value takes the next free
// number; nothing is renumbered or reused, and a value taken out of the
// editor stays here so old strings still read. Only a key whose meaning
// changes needs a new version.
export const AVATAR_STRING_VERSION = 1;
export const AVATAR_STRING_MAX_LENGTH = 256;

// The value 0 of a part that may be left out (glasses, a tie): none.
export const AVATAR_NO_PART_VALUE = 0;

// In the order of the symbol library of the approved avatar system, then the
// symbols added after it (#779).
const SYMBOLS = [
  "rose",
  "leaf",
  "rainbow",
  "bulb",
  "eu",
  "scales",
  "heart",
  "snake",
  "cross",
  "wheat",
  "bowtie",
  "plflag",
  "stripedTie",
  "kotylion",
  "eagle",
  "star",
  "dove",
  "olive",
  "fist",
  "torch",
  "book",
  "gear",
  "factory",
  "house",
  "tree",
  "globe",
  "shield",
  "crown",
  "anchor",
  "key",
  "flame",
  "sun",
  "mountain",
  "wave",
  "coin",
  "chart",
  "wheelchair",
  "family",
  "people",
  "ballot",
  "megaphone",
  "chain",
  "brokenChain",
  "padlock",
  "eye",
  "hourglass",
  "scroll",
  "parliament",
  "flag",
  "compass",
  "pin",
  "wrench",
  "atom",
  "recycle",
  "turbine",
  "solar",
  "car",
  "bicycle",
  "bus",
  "train",
  "nodes",
  "brokenHeart",
  "antlers",
  "feather",
] as const;

const HAIR_COLORS = [
  "platinum",
  "blonde",
  "darkBlonde",
  "lightBrown",
  "brown",
  "dark",
  "salt",
  "grey",
] as const;

const CLOTHING_COLORS = [
  "white",
  "cream",
  "beige",
  "sand",
  "khaki",
  "khakiDark",
  "olive",
  "oliveDark",
  "greenTee",
  "lightBlue",
  "blueTee",
  "navy",
  "slate",
  "black",
  "dash",
  "yellow",
  "gold",
  "turquoise",
  "athRed",
] as const;

// The kinds by name, for writing.
export const AVATAR_KIND_IDS = { emoji: 1, person: 2, symbol: 3 } as const;

// Version 1. Kind 1 is an emoji: its code points in lower-case hexadecimal
// joined by "-". Kind 2 is a person: the figure (01) or the silhouette
// (04). Kind 3 is a symbol: the emblem (05).
export const AVATAR_REGISTRY: Readonly<Record<number, AvatarRegistryKind>> = {
  [AVATAR_KIND_IDS.emoji]: {
    name: "emoji",
    keys: { 1: { field: "emoji" } },
  },
  [AVATAR_KIND_IDS.person]: {
    name: "person",
    keys: {
      1: { field: "style", values: ["01", "04"] },
      2: { field: "preset", values: ["m", "f"] },
      3: { field: "symbol", values: SYMBOLS },
      4: { field: "part.face", values: ["oval", "square", "round", "long"] },
      5: { field: "part.mouth", values: ["neutral", "smile", "lips"] },
      6: {
        field: "part.hair",
        values: [
          "crop",
          "sidePart",
          "quiff",
          "buzz",
          "slick",
          "receding",
          "wavy",
        ],
      },
      7: {
        field: "part.hairFront",
        values: ["swept", "fringe", "part", "cap", "pixie"],
      },
      8: {
        field: "part.hairBack",
        values: ["bob", "long", "wavy", "ponytail", "bun", "pixie"],
      },
      9: {
        field: "part.facialHair",
        values: ["stubble", "beard", "shortBeard", "moustache", "handlebar"],
      },
      10: { field: "part.glasses", values: ["rect", "round"] },
      11: { field: "part.earrings", values: ["stud", "drop"] },
      12: {
        field: "part.top",
        values: [
          "tee",
          "vtee",
          "shirt",
          "openShirt",
          "polo",
          "sweater",
          "suit",
          "blazer",
          "scoop",
          "folk",
          "gingham",
          "uniform",
          "overshirt",
        ],
      },
      13: {
        field: "part.neck",
        values: ["tie", "stripedTie", "darkTie", "bowtie"],
      },
      14: {
        field: "color.skin",
        values: ["skin1", "skin2", "skin3", "skin4", "skin5"],
      },
      15: { field: "color.hair", values: HAIR_COLORS },
      16: { field: "color.facialHair", values: HAIR_COLORS },
      17: { field: "color.clothing", values: CLOTHING_COLORS },
      18: { field: "color.clothingInner", values: CLOTHING_COLORS },
      19: { field: "color.collar", values: CLOTHING_COLORS },
      20: { field: "color.trim", values: CLOTHING_COLORS },
      21: { field: "color.neck", values: CLOTHING_COLORS },
      22: { field: "color.earrings", values: CLOTHING_COLORS },
    },
  },
  [AVATAR_KIND_IDS.symbol]: {
    name: "symbol",
    keys: { 1: { field: "symbol", values: SYMBOLS } },
  },
};
