import { type DrawnPerson, PersonKind } from "@/types/comparison";

import { exampleOrientations } from "../../../ResultsComparison.fixtures";
import type { ClosestGroup, ClosestPerson } from "./ClosestResults.types";

const [progressivism, traditionalism, interventionism] = exampleOrientations;

// The taker and five friends, as the overview draws them.
export const people: DrawnPerson[] = [
  { id: "taker", kind: PersonKind.Taker, name: "Ty" },
  ...[
    "oklch(76.5% 0.177 163.223)",
    "oklch(74.6% 0.16 232.661)",
    "oklch(82.8% 0.189 84.429)",
    "oklch(70.2% 0.183 293.541)",
    "oklch(71.2% 0.194 13.428)",
  ].map((color, index) => ({
    id: `friend-${index}`,
    kind: PersonKind.Friend,
    name: `Znajomy ${"ABCDE"[index]}`,
    color,
  })),
];

const [taker, first, second, third, fourth, fifth] = people;

// The taker and one friend, closest to different results.
export const pair: ClosestPerson[] = [
  { person: taker, entry: { orientation: progressivism, value: 78 } },
  { person: first, entry: { orientation: traditionalism, value: 64 } },
];

// A group of six: three on one result, two on another, one on a third.
export const group: ClosestPerson[] = [
  { person: taker, entry: { orientation: progressivism, value: 78 } },
  { person: first, entry: { orientation: traditionalism, value: 64 } },
  { person: second, entry: { orientation: progressivism, value: 91 } },
  { person: third, entry: { orientation: interventionism, value: 55 } },
  { person: fourth, entry: { orientation: progressivism, value: 60 } },
  { person: fifth, entry: { orientation: traditionalism, value: 70 } },
];

// The taker and one friend whose header names no result.
export const withUnnamed: ClosestPerson[] = [pair[0], { person: first }];

// One result and everyone closest to it, and the people closest to none.
export const namedGroup: ClosestGroup = {
  orientation: progressivism,
  people: [
    { person: taker, value: 78 },
    { person: second, value: 91 },
    { person: fourth, value: 60 },
  ],
};

export const unnamedGroup: ClosestGroup = {
  people: [{ person: first }],
};
