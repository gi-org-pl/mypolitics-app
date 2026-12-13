import type { MyQuizPreview } from "@/types/my-quizzes";
import type { Survey } from "@/types/survey";

// What a card of the author's list draws for a quiz of the account, as the
// API sends it: its orientations that takers see, with their pictures (an
// avatar, else the image) and colours, and its questions.
export const toPreviewFromSurvey = (survey: Survey): MyQuizPreview => {
  const orientations = survey.orientations
    .filter((orientation) => !orientation.isHidden)
    .map(({ imageUrl, color, avatar }) => ({ imageUrl, color, avatar }));

  return {
    colors: orientations.flatMap(({ color }) => (color ? [color] : [])),
    orientations,
    questionCount: survey.questions.length,
  };
};
