import { LEGACY_QUIZ_TAKERS } from "@/constants/legacy-quiz-takers";

// The texts of the two quizzes tagged as featured (`QUIZ_PLACEHOLDER_COUNTS`),
// in the order of the home page. They size the skeletons, so the cards that
// follow are as tall at every width. The first quiz has a logo for its name,
// one line tall.
export const QUIZZES = [
  {
    description:
      "Głosuj świadomie. Poznaj najbliższego sobie kandydata na prezydenta w 2025!",
    facts: { questionCount: 77, takers: 543_755, minutes: 10 },
  },
  {
    name: "Test polityczny lat 90.",
    description:
      "To test polityczny lat 90, z tamtejszymi partiami i problemami.",
    facts: {
      questionCount: 75,
      takers: LEGACY_QUIZ_TAKERS["test-polityczny-lat-90"],
      minutes: 8,
    },
  },
];

// More lines than the texts take in the narrowest column: the rest is cut off.
export const NAME_LINES = ["w-11/12", "w-3/5", "w-4/5"];
export const DESCRIPTION_LINES = [
  "w-full",
  "w-11/12",
  "w-1/2",
  "w-4/5",
  "w-3/5",
];

// Circles in the places of the picture's orientations, the outer ones cut in
// half by its edges: one circle a pitch, the first centred on the left edge.
export const PICTURE_CIRCLES_CLASS_NAME =
  "absolute inset-0 bg-[radial-gradient(circle,rgb(255_255_255/0.18)_calc((var(--row-pitch)-var(--row-gap))/2-0.5px),transparent_calc((var(--row-pitch)-var(--row-gap))/2))] bg-size-[var(--row-pitch)_100%] bg-position-[calc(var(--row-pitch)/-2)_center] bg-repeat-x";
