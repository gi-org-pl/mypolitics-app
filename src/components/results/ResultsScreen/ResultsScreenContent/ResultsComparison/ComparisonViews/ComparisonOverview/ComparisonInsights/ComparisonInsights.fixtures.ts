import {
  type DrawnPerson,
  type InsightQuestion,
  type InsightSide,
  PersonKind,
} from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

// The taker and two friends, as the cards draw them.
export const people: DrawnPerson[] = [
  { id: "taker", kind: PersonKind.Taker, name: "Ty" },
  {
    id: "friend-a",
    kind: PersonKind.Friend,
    name: "Znajomy A",
    color: "oklch(76.5% 0.177 163.223)",
  },
  {
    id: "friend-b",
    kind: PersonKind.Friend,
    name: "Znajomy B",
    color: "oklch(74.6% 0.16 232.661)",
  },
];

// The two friends as the bars draw them, in the same order.
export const others: Orientation[] = people
  .slice(1)
  .map(({ id, name, color }) =>
    createOrientation(id, name, { type: "person", color }),
  );

const question = createSurveyQuestion(
  "q1",
  [
    "Zdecydowanie za",
    "Częściowo za",
    "Częściowo przeciw",
    "Zdecydowanie przeciw",
  ],
  { text: "Władza sądownicza powinna być niezależna od parlamentu." },
);
const [stronglyAgree, , , stronglyDisagree] = question.possibleAnswers;

const choiceQuestion = createSurveyQuestion(
  "q2",
  ["Budować mieszkania komunalne", "Obniżyć podatki"],
  {
    answerType: "one-of-many",
    text: "Jaki jest najlepszy sposób na walkę z kryzysem mieszkaniowym?",
  },
);
const [council, taxes] = choiceQuestion.possibleAnswers;

const prounion = createOrientation("prounion", "Prounijność", {
  color: "#324c52",
});
const intervention = createOrientation("intervention", "Interwencjonizm", {
  color: "#e74c3c",
});

// The agreeing card of the taker and one friend.
export const pairAgree: InsightSide = {
  orientations: [{ orientation: prounion, values: [76, 80], spread: 4 }],
  questions: [
    {
      question,
      answers: [{ answer: stronglyAgree, people: [0, 1] }],
      spread: 0,
    },
  ],
  count: 17,
};

// The differing card of a group of three.
export const groupDiffer: InsightSide = {
  orientations: [
    { orientation: intervention, values: [15, 85, 40], spread: 70 },
  ],
  questions: [
    {
      question,
      answers: [
        { answer: stronglyAgree, people: [0, 2] },
        { answer: stronglyDisagree, people: [1] },
      ],
      spread: 3,
    },
  ],
  count: 58,
};

// A question of the differing card of a group with no scale: its answers
// are chips.
export const choiceDiffer: InsightQuestion = {
  question: choiceQuestion,
  answers: [
    { answer: council, people: [0] },
    { answer: taxes, people: [1, 2] },
  ],
  spread: 3,
};

// A card of an orientation that answered too little of the quiz: questions
// only.
export const questionsOnly: InsightSide = { ...pairAgree, orientations: [] };
