import type { HomeEditorFigure } from "@/types/home-editor-example";

const figure = (
  preset: HomeEditorFigure["preset"],
  parts: Record<string, string>,
  colors: Record<string, string>,
): HomeEditorFigure => ({ preset, parts, colors });

// The people of the examples in the editor's section of the home page: six
// grown-ups of different ages and six young ones. Every group is made of
// them.
export const HOME_EDITOR_FIGURES = {
  neighbour: figure(
    "f",
    {
      face: "oval",
      mouth: "smile",
      hairFront: "fringe",
      hairBack: "bob",
      glasses: "round",
      top: "sweater",
    },
    { skin: "skin2", hair: "brown", clothing: "athRed" },
  ),
  farmer: figure(
    "m",
    {
      face: "long",
      mouth: "neutral",
      hair: "receding",
      facialHair: "moustache",
      top: "openShirt",
    },
    { skin: "skin3", hair: "grey", clothing: "olive" },
  ),
  engineer: figure(
    "m",
    { face: "oval", mouth: "smile", hair: "quiff", top: "tee" },
    { skin: "skin4", hair: "dark", clothing: "blueTee" },
  ),
  shopkeeper: figure(
    "f",
    {
      face: "oval",
      mouth: "smile",
      hairFront: "swept",
      hairBack: "long",
      top: "blazer",
    },
    { skin: "skin1", hair: "blonde", clothing: "navy" },
  ),
  librarian: figure(
    "f",
    {
      face: "round",
      mouth: "smile",
      hairFront: "part",
      hairBack: "bun",
      top: "shirt",
    },
    { skin: "skin3", hair: "salt", clothing: "turquoise" },
  ),
  carpenter: figure(
    "m",
    {
      face: "square",
      mouth: "smile",
      hair: "crop",
      facialHair: "beard",
      top: "polo",
    },
    { skin: "skin2", hair: "lightBrown", clothing: "greenTee" },
  ),
  reader: figure(
    "f",
    {
      face: "round",
      mouth: "smile",
      hairFront: "fringe",
      hairBack: "long",
      glasses: "round",
      top: "tee",
    },
    { skin: "skin1", hair: "dark", clothing: "yellow" },
  ),
  runner: figure(
    "f",
    {
      face: "oval",
      mouth: "smile",
      hairFront: "swept",
      hairBack: "ponytail",
      top: "vtee",
    },
    { skin: "skin4", hair: "brown", clothing: "turquoise" },
  ),
  drummer: figure(
    "m",
    { face: "round", mouth: "smile", hair: "wavy", top: "tee" },
    { skin: "skin2", hair: "blonde", clothing: "athRed" },
  ),
  programmer: figure(
    "m",
    {
      face: "oval",
      mouth: "neutral",
      hair: "sidePart",
      glasses: "rect",
      top: "overshirt",
    },
    { skin: "skin3", hair: "dark", clothing: "slate" },
  ),
  painter: figure(
    "f",
    {
      face: "oval",
      mouth: "lips",
      hairFront: "pixie",
      hairBack: "pixie",
      earrings: "drop",
      top: "scoop",
    },
    { skin: "skin5", hair: "dark", clothing: "lightBlue", earrings: "gold" },
  ),
  skater: figure(
    "m",
    { face: "long", mouth: "smile", hair: "buzz", top: "sweater" },
    { skin: "skin5", hair: "dark", clothing: "gold" },
  ),
} as const satisfies Record<string, HomeEditorFigure>;
