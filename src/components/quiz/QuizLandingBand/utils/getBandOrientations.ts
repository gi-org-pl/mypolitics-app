import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";
import type { Survey } from "@/types/survey";
import { getCatalogueOrientations } from "@/utils/quiz-catalogue/getCatalogueOrientations";

// Fewer are no row. A quiz that checks knowledge has two orientations, right
// and wrong, which say nothing about the quiz.
const MIN_COUNT = 3;

// The orientations the band shows in a row along its bottom edge: those of
// the quiz's card that have a picture, none when there are too few.
export const getBandOrientations = (
  orientations: Survey["orientations"],
): QuizCatalogueOrientation[] => {
  const pictured = getCatalogueOrientations(orientations).filter(
    ({ avatar, imageUrl }) => avatar !== undefined || imageUrl !== undefined,
  );

  return pictured.length < MIN_COUNT ? [] : pictured;
};
