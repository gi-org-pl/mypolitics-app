import { SkeletonSweep } from "@/components/shared/SkeletonSweep/SkeletonSweep";
import { SkeletonText } from "@/components/shared/SkeletonText/SkeletonText";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import {
  QUIZ_ABOUT_CLASS_NAME,
  QUIZ_ABOUT_COLUMNS_CLASS_NAME,
  QUIZ_ABOUT_DESCRIPTION_CLASS_NAME,
  QUIZ_ABOUT_PARAGRAPH_CLASS_NAME,
} from "@/constants/quiz-landing-layout";

import { DESCRIPTION_LINES } from "./QuizLandingAboutSkeleton.constants";

// The place of `QuizAbout`: the lines of the description. Not every quiz names
// its authors, so they have no shapes.
export const QuizLandingAboutSkeleton = () => (
  <div className={`relative overflow-hidden ${QUIZ_ABOUT_CLASS_NAME}`}>
    <div className={QUIZ_LANDING_CONTAINER_CLASS_NAME}>
      <div className={QUIZ_ABOUT_COLUMNS_CLASS_NAME}>
        <div className={`w-full ${QUIZ_ABOUT_DESCRIPTION_CLASS_NAME}`}>
          <div className={QUIZ_ABOUT_PARAGRAPH_CLASS_NAME}>
            <SkeletonText tone="light" lines={DESCRIPTION_LINES} />
          </div>
        </div>
      </div>
    </div>
    <SkeletonSweep tone="light" index={1} />
  </div>
);
