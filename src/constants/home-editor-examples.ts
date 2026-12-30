import { msg } from "@lingui/core/macro";

import { HOME_EDITOR_FIGURES as FIGURES } from "@/constants/home-editor-figures";
import type { AvatarConfig } from "@/types/avatar";
import type {
  HomeEditorExample,
  HomeEditorExampleId,
  HomeEditorFigure,
  HomeEditorPerson,
} from "@/types/home-editor-example";

const portrait = (
  preset: AvatarConfig["preset"],
  symbol: string,
  parts: Record<string, string>,
  colors: Record<string, string>,
): AvatarConfig => ({ style: "01", symbol, preset, parts, colors });

const person = (
  figure: HomeEditorFigure,
  orientationId: string,
  left: number,
  top: number,
): HomeEditorPerson => ({ figure, orientationId, left, top });

// The quizzes the editor's section of the home page tells its stories with:
// one per group, each with its own kind of result. None of them is
// published, and everything in them can be set in the editor. A group has
// six people, the most the app compares at once.
export const HOME_EDITOR_EXAMPLES: Record<
  HomeEditorExampleId,
  HomeEditorExample
> = {
  commune: {
    id: "commune",
    slug: "home-energia",
    title: msg`Skąd energia dla naszej gminy?`,
    description: msg`Przykład: sześcioro mieszkańców odpowiada na pytania, a kompas pokazuje, kto gdzie stoi. Troje to Prosumenci, a po jednej osobie: Innowator, Strażnik krajobrazu i Oszczędny praktyk.`,
    orientations: [
      {
        id: "prosument",
        name: msg`Prosument`,
        color: "#C9A227",
        icon: "fa-solar-panel",
      },
      {
        id: "innowator",
        name: msg`Innowator`,
        color: "#2F6E9E",
        icon: "fa-lightbulb",
      },
      {
        id: "straznik",
        name: msg`Strażnik krajobrazu`,
        color: "#3E9B5B",
        icon: "fa-tree",
      },
      {
        id: "praktyk",
        name: msg`Oszczędny praktyk`,
        color: "#7A5C2E",
        icon: "fa-coins",
      },
    ],
    people: [
      person(FIGURES.neighbour, "prosument", 0.64, 0.15),
      person(FIGURES.farmer, "straznik", 0.72, 0.68),
      person(FIGURES.engineer, "prosument", 0.88, 0.34),
      person(FIGURES.shopkeeper, "innowator", 0.3, 0.3),
      person(FIGURES.librarian, "prosument", 0.66, 0.39),
      person(FIGURES.carpenter, "praktyk", 0.34, 0.66),
    ],
    stage: {
      kind: "compass",
      horizontalName: msg`Tempo zmian`,
      verticalName: msg`Kto decyduje?`,
      quadrants: {
        topLeft: "innowator",
        topRight: "prosument",
        bottomLeft: "praktyk",
        bottomRight: "straznik",
      },
    },
  },
  class: {
    id: "class",
    slug: "home-lalka",
    title: msg`Kim jesteś w „Lalce”?`,
    description: msg`Przykład: sześcioro uczniów odpowiada na pytania, a quiz dopasowuje każdemu postać z „Lalki”. Po dwie osoby to Łęcka i Rzecki, po jednej Wokulski i Ochocki.`,
    orientations: [
      {
        id: "wokulski",
        name: msg`Wokulski`,
        color: "#B5523B",
        icon: "fa-coins",
        figure: portrait(
          "m",
          "fa-coins",
          {
            face: "square",
            mouth: "neutral",
            hair: "sidePart",
            facialHair: "shortBeard",
            top: "suit",
            neck: "bowtie",
          },
          { skin: "skin3", hair: "dark", clothing: "black", neck: "black" },
        ),
      },
      {
        id: "lecka",
        name: msg`Łęcka`,
        color: "#8E4FA8",
        icon: "fa-crown",
        figure: portrait(
          "f",
          "fa-crown",
          {
            face: "oval",
            mouth: "lips",
            hairFront: "part",
            hairBack: "bun",
            earrings: "drop",
            top: "scoop",
          },
          {
            skin: "skin1",
            hair: "blonde",
            clothing: "cream",
            earrings: "gold",
          },
        ),
      },
      {
        id: "rzecki",
        name: msg`Rzecki`,
        color: "#3F78C1",
        icon: "fa-book-open",
        figure: portrait(
          "m",
          "fa-book-open",
          {
            face: "long",
            mouth: "neutral",
            hair: "receding",
            facialHair: "moustache",
            top: "suit",
            neck: "tie",
          },
          { skin: "skin2", hair: "grey", clothing: "slate", neck: "athRed" },
        ),
      },
      {
        id: "ochocki",
        name: msg`Ochocki`,
        color: "#2E9E8F",
        icon: "fa-atom",
        figure: portrait(
          "m",
          "fa-atom",
          {
            face: "oval",
            mouth: "smile",
            hair: "wavy",
            glasses: "round",
            top: "shirt",
          },
          { skin: "skin2", hair: "brown", clothing: "white" },
        ),
      },
    ],
    people: [
      person(FIGURES.reader, "lecka", 0.65, 0.39),
      person(FIGURES.drummer, "rzecki", 0.14, 0.89),
      person(FIGURES.runner, "wokulski", 0.25, 0.39),
      person(FIGURES.programmer, "ochocki", 0.75, 0.89),
      person(FIGURES.painter, "rzecki", 0.35, 0.89),
      person(FIGURES.skater, "lecka", 0.86, 0.39),
    ],
    stage: { kind: "characters" },
  },
  team: {
    id: "team",
    slug: "home-wolontariusz",
    title: msg`Jakim jesteś wolontariuszem?`,
    description: msg`Przykład: sześć osób z zespołu odpowiada na pytania, a ranking pokazuje, w czym każda jest najmocniejsza. Troje to Organizatorzy, a po jednej osobie: Opiekun, Ambasador i Ekspert.`,
    orientations: [
      {
        id: "organizator",
        name: msg`Organizator`,
        color: "#D9762B",
        icon: "fa-clipboard-list",
      },
      {
        id: "opiekun",
        name: msg`Opiekun`,
        color: "#D64550",
        icon: "fa-hand-holding-heart",
      },
      {
        id: "ambasador",
        name: msg`Ambasador`,
        color: "#2A9CB8",
        icon: "fa-bullhorn",
      },
      {
        id: "ekspert",
        name: msg`Ekspert`,
        color: "#3F78C1",
        icon: "fa-lightbulb",
      },
    ],
    people: [
      person(FIGURES.runner, "organizator", 0.86, 0.16),
      person(FIGURES.carpenter, "opiekun", 0.76, 0.41),
      person(FIGURES.shopkeeper, "ambasador", 0.68, 0.66),
      person(FIGURES.skater, "organizator", 0.64, 0.16),
      person(FIGURES.librarian, "ekspert", 0.58, 0.91),
      person(FIGURES.programmer, "organizator", 0.42, 0.16),
    ],
    stage: {
      kind: "ranking",
      values: { organizator: 86, opiekun: 76, ambasador: 68, ekspert: 58 },
    },
  },
  friends: {
    id: "friends",
    slug: "home-podroznik",
    title: msg`Góry czy plaża?`,
    description: msg`Przykład: sześcioro znajomych odpowiada na pytania, a oś pokazuje, komu bliżej w góry, a komu na plażę. Czworo to Górołazi, dwoje to Plażowicze.`,
    orientations: [
      {
        id: "gory",
        name: msg`Górołaz`,
        color: "#2F7F79",
        icon: "fa-mountain-sun",
      },
      {
        id: "plaza",
        name: msg`Plażowicz`,
        color: "#F2B632",
        icon: "fa-umbrella-beach",
      },
    ],
    people: [
      person(FIGURES.engineer, "gory", 0.13, 0.76),
      person(FIGURES.painter, "plaza", 0.66, 0.76),
      person(FIGURES.reader, "gory", 0.35, 0.76),
      person(FIGURES.drummer, "plaza", 0.87, 0.76),
      person(FIGURES.neighbour, "gory", 0.46, 0.56),
      person(FIGURES.farmer, "gory", 0.24, 0.56),
    ],
    stage: { kind: "axis", startId: "gory", endId: "plaza" },
  },
};
