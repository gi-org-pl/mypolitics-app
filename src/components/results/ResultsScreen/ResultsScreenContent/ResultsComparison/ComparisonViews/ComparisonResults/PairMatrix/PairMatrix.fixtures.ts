import {
  type DrawnPerson,
  type PairAgreement,
  PersonKind,
} from "@/types/comparison";
import { getPairMatrix } from "@/utils/comparison/agreement/getPairMatrix";

// The six tints of friends, in the order of adding.
const TINTS = [
  "oklch(76.5% 0.177 163.223)",
  "oklch(74.6% 0.16 232.661)",
  "oklch(82.8% 0.189 84.429)",
  "oklch(70.2% 0.183 293.541)",
  "oklch(71.2% 0.194 13.428)",
];

// The taker and `count - 1` friends by their default names.
export const toPeople = (count: number): DrawnPerson[] => [
  { id: "taker", kind: PersonKind.Taker, name: "Ty" },
  ...TINTS.slice(0, count - 1).map((color, index) => ({
    id: `friend-${index}`,
    kind: PersonKind.Friend,
    name: `Znajomy ${"ABCDE"[index]}`,
    color,
  })),
];

// The scores of the pairs of six people, from the design.
const SCORES: Record<string, number> = {
  "0-1": 64,
  "0-2": 51,
  "0-3": 38,
  "0-4": 57,
  "0-5": 44,
  "1-2": 47,
  "1-3": 41,
  "1-4": 52,
  "1-5": 68,
  "2-3": 55,
  "2-4": 61,
  "2-5": 39,
  "3-4": 49,
  "3-5": 33,
  "4-5": 46,
};

// The matrix of the first `count` people of the design.
export const toRows = (count: number) => {
  const pairs: PairAgreement[] = Object.entries(SCORES)
    .map(([key, score]) => {
      const [first, second] = key.split("-").map(Number);

      return { first, second, score };
    })
    .filter(({ second }) => second < count);

  return getPairMatrix(pairs, count);
};
