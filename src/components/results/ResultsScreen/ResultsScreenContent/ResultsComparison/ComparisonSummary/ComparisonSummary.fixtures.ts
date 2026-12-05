import { GLYPHS } from "@/constants/image.fixtures";
import {
  Agreement,
  type ComparisonCounts,
  type DrawnPerson,
  PersonKind,
} from "@/types/comparison";

// The six tints of the people of a comparison, in the order of adding:
// emerald, sky, amber, violet, rose and lime, all 400.
const TINTS = [
  "oklch(76.5% 0.177 163.223)",
  "oklch(74.6% 0.16 232.661)",
  "oklch(82.8% 0.189 84.429)",
  "oklch(70.2% 0.183 293.541)",
  "oklch(71.2% 0.194 13.428)",
  "oklch(84.1% 0.238 128.85)",
];

const LETTERS = ["A", "B", "C", "D", "E"];

// One friend, by the default name.
export const oneFriend: DrawnPerson[] = [
  { id: "friend", kind: PersonKind.Friend, name: "Znajomy", color: TINTS[0] },
];

// Friends by the default names of a group: "Znajomy A", "Znajomy B", ...
export const toFriends = (count: number): DrawnPerson[] =>
  LETTERS.slice(0, count).map((letter, index) => ({
    id: `friend-${letter}`,
    kind: PersonKind.Friend,
    name: `Znajomy ${letter}`,
    color: TINTS[index],
  }));

// A link opened by someone who is not in it: the result of the page as its
// first person, by the default name with the letter A in the first tint, and
// the others after it, with the letters B and C.
export const linkedTaker: DrawnPerson = {
  id: "taker-result",
  kind: PersonKind.Friend,
  name: "Znajomy A",
  color: TINTS[0],
};

export const linkedFriends: DrawnPerson[] = toFriends(3).slice(1);

export const liberal: DrawnPerson[] = [
  {
    id: "liberal",
    kind: PersonKind.Orientation,
    name: "Liberał",
    color: "#e2b93b",
    imageUrl: GLYPHS.widest,
  },
];

// 24 questions the two agree on, 12 they do not and 6 one of them left: 67%.
export const pairCounts: ComparisonCounts = {
  agreements: {
    [Agreement.Agree]: 24,
    [Agreement.Disagree]: 12,
    [Agreement.Neither]: 6,
  },
  answered: 42,
  total: 42,
};

// An orientation with answers to 90 of the 102 questions of a quiz.
export const coveredCounts: ComparisonCounts = {
  agreements: {
    [Agreement.Agree]: 52,
    [Agreement.Disagree]: 38,
    [Agreement.Neither]: 12,
  },
  answered: 90,
  total: 102,
};

// An orientation with answers to 42 of the 102 questions: below 80%.
export const partialCounts: ComparisonCounts = {
  agreements: {
    [Agreement.Agree]: 25,
    [Agreement.Disagree]: 17,
    [Agreement.Neither]: 60,
  },
  answered: 42,
  total: 102,
};
