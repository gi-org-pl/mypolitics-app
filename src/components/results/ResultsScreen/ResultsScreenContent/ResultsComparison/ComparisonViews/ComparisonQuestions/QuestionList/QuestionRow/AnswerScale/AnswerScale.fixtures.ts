import { type DrawnPerson, PersonKind } from "@/types/comparison";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

// The taker and five friends, as the list draws them.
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

export const scaleQuestion = createSurveyQuestion(
  "q1",
  [
    "Zdecydowanie za",
    "Częściowo za",
    "Częściowo przeciw",
    "Zdecydowanie przeciw",
  ],
  { text: "Podatki powinny być niższe." },
);

export const choiceQuestion = createSurveyQuestion(
  "q2",
  ["Budować mieszkania komunalne", "Obniżyć podatki", "Nic nie zmieniać"],
  {
    answerType: "one-of-many",
    text: "Jaki jest najlepszy sposób na walkę z kryzysem mieszkaniowym?",
  },
);

export const [stronglyAgree, agree, disagree, stronglyDisagree] =
  scaleQuestion.possibleAnswers;
export const [council, taxes] = choiceQuestion.possibleAnswers;
