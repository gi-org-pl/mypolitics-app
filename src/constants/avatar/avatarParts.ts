import type { AvatarPartSlot } from "@/types/avatar";

// An optional part left out, as it is stored: no glasses, no tie.
export const NO_PART = "none";

const FIGURE = ["01", "04"] as const;
const PORTRAIT = ["01"] as const;
const BOTH = ["m", "f"] as const;

// The parts of the figure by slot, in the avatar system's ids. Only the
// parts of the chosen style and preset are read; an unknown id falls back
// to the preset's part. Style 04 is a silhouette: face, hair and, for M,
// facial hair. Style 05 has no figure.
export const AVATAR_PART_SLOTS: Readonly<Record<string, AvatarPartSlot>> = {
  face: {
    tab: "face",
    styles: FIGURE,
    presets: BOTH,
    options: ["oval", "square", "round", "long"],
  },
  mouth: {
    tab: "face",
    styles: PORTRAIT,
    presets: BOTH,
    options: ["neutral", "smile", "lips"],
  },
  hair: {
    tab: "hair",
    styles: FIGURE,
    presets: ["m"],
    options: ["crop", "sidePart", "quiff", "buzz", "slick", "receding", "wavy"],
  },
  hairFront: {
    tab: "hair",
    styles: FIGURE,
    presets: ["f"],
    options: ["swept", "fringe", "part", "cap", "pixie"],
  },
  hairBack: {
    tab: "hair",
    styles: FIGURE,
    presets: ["f"],
    options: ["bob", "long", "wavy", "ponytail", "bun", "pixie"],
  },
  facialHair: {
    tab: "facialHair",
    styles: FIGURE,
    presets: ["m"],
    options: ["stubble", "beard", "shortBeard", "moustache", "handlebar"],
    optional: true,
  },
  glasses: {
    tab: "glasses",
    styles: PORTRAIT,
    presets: BOTH,
    options: ["rect", "round"],
    optional: true,
  },
  earrings: {
    tab: "earrings",
    styles: PORTRAIT,
    presets: BOTH,
    options: ["stud", "drop"],
    optional: true,
  },
  top: {
    tab: "top",
    styles: PORTRAIT,
    presets: BOTH,
    options: [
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
  neck: {
    tab: "neck",
    styles: PORTRAIT,
    presets: BOTH,
    options: ["tie", "stripedTie", "darkTie", "bowtie"],
    optional: true,
  },
};
