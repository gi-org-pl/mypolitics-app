import type { AvatarConfig } from "@/types/avatar";

import type { ProbeOfferPerson } from "./SurveyProbeOfferPicture.types";

const person = (
  preset: AvatarConfig["preset"],
  symbol: string,
  color: string,
  parts: Record<string, string>,
  colors: Record<string, string>,
): ProbeOfferPerson => ({
  color,
  config: {
    style: "01",
    symbol,
    preset,
    parts: { face: "oval", mouth: "smile", ...parts },
    colors: {
      clothingInner: "white",
      collar: "white",
      trim: "white",
      earrings: "gold",
      ...colors,
    },
  },
});

// The made-up people around the free place, which is in the middle of the
// second of the three rows.
export const PEOPLE_ABOVE: readonly ProbeOfferPerson[] = [
  person(
    "f",
    "fa-headphones",
    "#1F9C9A",
    { hairFront: "fringe", hairBack: "long", top: "sweater" },
    { skin: "skin3", hair: "dark", clothing: "yellow" },
  ),
  person(
    "m",
    "fa-bicycle",
    "#D1654A",
    { hair: "wavy", top: "tee" },
    { skin: "skin3", hair: "brown", clothing: "white" },
  ),
  person(
    "f",
    "fa-book-open",
    "#4F9A6A",
    { hairFront: "swept", hairBack: "bun", top: "tee", glasses: "round" },
    { skin: "skin1", hair: "blonde", clothing: "navy" },
  ),
  person(
    "m",
    "fa-music",
    "#D18A12",
    { hair: "quiff", top: "openShirt" },
    { skin: "skin4", hair: "dark", clothing: "lightBlue" },
  ),
  person(
    "f",
    "fa-leaf",
    "#8573C4",
    { hairFront: "part", hairBack: "wavy", top: "overshirt" },
    { skin: "skin2", hair: "lightBrown", clothing: "olive" },
  ),
  person(
    "m",
    "fa-puzzle-piece",
    "#4E8FBE",
    { hair: "sidePart", top: "sweater", glasses: "rect" },
    { skin: "skin1", hair: "blonde", clothing: "athRed" },
  ),
];

export const PEOPLE_BEFORE: readonly ProbeOfferPerson[] = [
  person(
    "m",
    "fa-dumbbell",
    "#B98512",
    { hair: "buzz", top: "vtee" },
    { skin: "skin5", hair: "dark", clothing: "greenTee" },
  ),
  person(
    "f",
    "fa-drum",
    "#C75B78",
    { hairFront: "pixie", hairBack: "pixie", top: "shirt", earrings: "stud" },
    { skin: "skin2", hair: "platinum", clothing: "turquoise" },
  ),
];

export const PEOPLE_AFTER: readonly ProbeOfferPerson[] = [
  person(
    "f",
    "fa-tent",
    "#3F7FB8",
    { hairFront: "cap", hairBack: "ponytail", top: "tee" },
    { skin: "skin4", hair: "brown", clothing: "gold" },
  ),
  person(
    "m",
    "fa-rocket",
    "#4F9A6A",
    { hair: "crop", top: "polo", facialHair: "stubble" },
    { skin: "skin3", hair: "lightBrown", clothing: "blueTee" },
  ),
];

export const PEOPLE_BELOW: readonly ProbeOfferPerson[] = [
  person(
    "f",
    "fa-seedling",
    "#D1654A",
    { hairFront: "swept", hairBack: "bob", top: "vtee" },
    { skin: "skin1", hair: "dark", clothing: "athRed" },
  ),
  person(
    "m",
    "fa-mountain",
    "#1F9C9A",
    { hair: "wavy", top: "overshirt" },
    { skin: "skin2", hair: "blonde", clothing: "slate" },
  ),
  person(
    "f",
    "fa-lightbulb",
    "#8573C4",
    { hairFront: "part", hairBack: "long", top: "shirt", glasses: "rect" },
    { skin: "skin2", hair: "blonde", clothing: "slate" },
  ),
  person(
    "m",
    "fa-compass",
    "#D18A12",
    { hair: "quiff", top: "sweater" },
    { skin: "skin5", hair: "brown", clothing: "greenTee" },
  ),
  person(
    "f",
    "fa-feather",
    "#C75B78",
    { hairFront: "fringe", hairBack: "bob", top: "tee" },
    { skin: "skin3", hair: "platinum", clothing: "gold" },
  ),
  person(
    "m",
    "fa-rainbow",
    "#4E8FBE",
    { hair: "crop", top: "openShirt" },
    { skin: "skin2", hair: "dark", clothing: "white" },
  ),
];
