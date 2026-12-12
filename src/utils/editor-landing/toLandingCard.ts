import type { LandingQuizSpec } from "@/types/editor-landing";
import type { QuizCardEntry } from "@/types/quiz-catalogue";
import type { Survey } from "@/types/survey";

// About half a minute a question, as the catalogue's quizzes average.
const SECONDS_PER_QUESTION = 30;

// An example quiz of a landing page as its card draws it: the use case as
// the card's line, the orientations with the icons the editor draws, no
// takers - nobody has solved it - and no link, as it is published nowhere.
export const toLandingCard = (
  spec: LandingQuizSpec,
  survey: Survey,
): QuizCardEntry => {
  const questionCount = spec.questions?.length ?? spec.questionCount ?? 0;
  const shown = survey.orientations.filter(
    ({ type, isHidden }) => type !== "compass" && isHidden !== true,
  );

  return {
    slug: spec.slug,
    isExample: true,
    name: { id: spec.title, message: spec.title },
    description: spec.useCase,
    questionCount,
    minutes: Math.max(
      1,
      Math.round((questionCount * SECONDS_PER_QUESTION) / 60),
    ),
    colors: survey.orientations.flatMap(({ color }) => (color ? [color] : [])),
    resultKinds: ["identity"],
    orientations: shown.map(({ name, color, avatar, imageUrl }) => ({
      name: name ?? "",
      ...(color === undefined ? {} : { color }),
      ...(imageUrl === undefined ? {} : { imageUrl }),
      ...(avatar === undefined ? {} : { avatar }),
    })),
  };
};
