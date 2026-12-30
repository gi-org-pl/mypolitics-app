import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { OrientationType } from "@/types/orientation";
import type { QuizBackgroundSource } from "@/types/quiz-background";
import type { ResultEntry } from "@/types/results";
import type { ShortResults, ShortResultsAxis } from "@/types/short-results";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { toShortResultsAxis } from "./toShortResultsAxis";

// The cards of made-up quizzes, for tests and stories: one with every slot
// filled, and the shapes a card takes where a quiz has less, or more. Every
// icon is written into its address, so nothing is fetched.

// The background of a made-up quiz.
export const shortResultsBackground: QuizBackgroundSource = {
  slug: "mypolitics",
  colors: ["#2f9e44", "#8443e9", "#d64550", "#2f80ed"],
};

const createEntry = (
  name: string,
  value: number | undefined,
  color: string,
  icon: OrientationIconId,
  type: OrientationType = "ideology",
): ResultEntry => ({
  orientation: {
    id: name,
    type,
    name,
    color,
    imageUrl: toOrientationIconUrl(icon, color),
  },
  value,
});

const createAxis = (
  name: string | undefined,
  start: ResultEntry,
  end: ResultEntry,
): ShortResultsAxis =>
  toShortResultsAxis(
    { id: `${start.orientation.id}-${end.orientation.id}`, start, end },
    { marker: 50 },
    name,
  );

const worldviewAxis = createAxis(
  "Światopogląd",
  createEntry("Progresywizm", 71, "#8443e9", "fa-feather"),
  createEntry("Tradycjonalizm", 29, "#c0632b", "fa-church"),
);
const stateAxis = createAxis(
  "Ustrój",
  createEntry("Demokracja", 64, "#2f80ed", "fa-check-to-slot"),
  createEntry("Autorytaryzm", 22, "#7a1f3d", "fa-crown"),
);
const economyAxis = createAxis(
  "Gospodarka",
  createEntry("Regulacjonizm", 48, "#d64550", "fa-gears"),
  createEntry("Leseferyzm", 41, "#e0a100", "fa-coins"),
);
const foreignAxis = createAxis(
  "Polityka zagraniczna",
  createEntry("Kosmopolityzm", 58, "#1c9c8c", "fa-globe"),
  createEntry("Nacjonalizm", 33, "#4a5568", "fa-flag"),
);
const ecologyAxis = createAxis(
  "Ekologia",
  createEntry("Ekologizm", 82, "#2f9e44", "fa-leaf"),
  createEntry("Produktywizm", 14, "#8d6e63", "fa-industry"),
);

// A quiz with a header, a compass, axes by category, parties and traits.
export const fullShortResults: ShortResults = {
  identity: {
    result: {
      name: "Zielony socjaldemokrata",
      imageUrl: toOrientationIconUrl("fa-seedling"),
      color: "#2f9e44",
      confidence: 82,
      band: "match",
    },
  },
  position: {
    type: "nolan_chart",
    id: "compass",
    position: 0,
    column: "start",
    horizontal: {
      id: "economic",
      name: "Gospodarczo",
      start: createEntry("Lewica", 68, "#d64550", "fa-hand-holding-hand"),
      end: createEntry("Prawica", 32, "#2f80ed", "fa-coins"),
    },
    vertical: {
      id: "social",
      name: "Światopoglądowo",
      start: createEntry("Wolnościowo", 74, "#2f9e44", "fa-dove"),
      end: createEntry("Konserwatywnie", 21, "#8443e9", "fa-landmark"),
    },
    labels: {
      horizontalStartModerate: "Umiarkowana lewica",
      horizontalStartExtreme: "Skrajna lewica",
      verticalStartModerate: "Umiarkowanie wolnościowo",
      verticalStartExtreme: "Skrajnie wolnościowo",
    },
    colors: {},
  },
  axes: [worldviewAxis, stateAxis, economyAxis, foreignAxis, ecologyAxis],
  matches: [
    createEntry("Partia Ogrodników", 78, "#2f9e44", "fa-tree", "party"),
    createEntry("Unia Miast", 61, "#2f80ed", "fa-building", "party"),
  ],
  traits: [
    createEntry("Zieloni", undefined, "#2f9e44", "fa-leaf").orientation,
    createEntry("Równość", undefined, "#8443e9", "fa-equals").orientation,
  ],
};

export const noCompassShortResults: ShortResults = {
  ...fullShortResults,
  position: undefined,
};

export const noMatchesShortResults: ShortResults = {
  ...fullShortResults,
  matches: [],
  traits: [],
};

// The parties are the ones linked to the identity, with no value of their own.
export const linkedMatchesShortResults: ShortResults = {
  ...fullShortResults,
  matches: fullShortResults.matches.map(({ orientation }) => ({ orientation })),
};

// The header of the quiz names nobody: nothing reaches a partial match.
export const unmatchedShortResults: ShortResults = {
  ...fullShortResults,
  identity: { result: null },
  traits: [],
};

const correctAnswers = createEntry("Poprawne", 73, "#2f9e44", "fa-lightbulb");

// A quiz with one axis and nothing else.
export const minimalShortResults: ShortResults = {
  axes: [
    createAxis(
      undefined,
      correctAnswers,
      createEntry("Niepoprawne", 27, "#d64550", "fa-ban"),
    ),
  ],
  matches: [],
  traits: [],
};

// A quiz that ends in one of its identities and measures nothing else.
export const identityShortResults: ShortResults = {
  identity: fullShortResults.identity,
  axes: [],
  matches: [],
  traits: [],
};

// A quiz that measures what the taker knows: a score and its bar, with no
// second side.
export const knowledgeShortResults: ShortResults = {
  identity: {
    result: {
      name: "Znawca Polski",
      avatar: { kind: "emoji", emoji: "\u{1F1F5}\u{1F1F1}" },
      color: "#d64550",
      confidence: 73,
      band: "partial",
    },
  },
  axes: [
    {
      id: correctAnswers.orientation.id,
      start: correctAnswers,
      lead: correctAnswers.orientation,
      marker: false,
    },
  ],
  matches: [],
  traits: [],
};

const LONG_NAME =
  "Radykalizm społeczno-gospodarczy z bardzo długą nazwą autorską";

// Names as long as a quiz may give them, and a party without a logo.
export const longNamesShortResults: ShortResults = {
  ...fullShortResults,
  identity: {
    result: {
      name: "Umiarkowany zwolennik gospodarki regulowanej i państwa opiekuńczego",
      confidence: 64,
      band: "partial",
    },
  },
  axes: [
    createAxis(
      "Stosunek do instytucji ponadnarodowych",
      createEntry(LONG_NAME, 55, "#8443e9", "fa-feather"),
      createEntry("Tradycjonalizm", 45, "#c0632b", "fa-church"),
    ),
    economyAxis,
  ],
  matches: [
    {
      orientation: {
        id: "long-party",
        type: "party",
        name: "Komitet Wyborczy Wyborców Mieszkańcy Małych i Średnich Miast",
      },
      value: 66,
    },
    createEntry("Unia Miast", 61, "#2f80ed", "fa-building", "party"),
  ],
};

// An axis whose sides are equal, beside one with a lead.
export const tiedShortResults: ShortResults = {
  ...fullShortResults,
  axes: [
    createAxis(
      "Gospodarka",
      createEntry("Regulacjonizm", 50, "#d64550", "fa-gears"),
      createEntry("Leseferyzm", 50, "#2f9e44", "fa-coins"),
    ),
    worldviewAxis,
  ],
};

// More axes than fit in one column, in a quiz with no compass and no matches.
export const manyAxesShortResults: ShortResults = {
  identity: fullShortResults.identity,
  axes: [1, 2].flatMap((round) =>
    [worldviewAxis, stateAxis, economyAxis, foreignAxis, ecologyAxis].map(
      (axis) => ({ ...axis, id: `${axis.id}-${round}` }),
    ),
  ),
  matches: [],
  traits: [],
};

// More traits than share a line with the name of the site.
export const manyTraitsShortResults: ShortResults = {
  ...fullShortResults,
  position: undefined,
  traits: [
    ...fullShortResults.traits,
    createEntry("Praworządność", undefined, "#2f80ed", "fa-gavel").orientation,
    createEntry("Samorządność", undefined, "#1c9c8c", "fa-people-group")
      .orientation,
    createEntry("Praca", undefined, "#d64550", "fa-hammer").orientation,
  ],
};
