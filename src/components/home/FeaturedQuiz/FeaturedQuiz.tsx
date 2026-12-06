import { FeaturedQuizBanner } from "@/components/quiz/FeaturedQuizBanner/FeaturedQuizBanner";
import { QuizCard } from "@/components/shared/QuizCard/QuizCard";

import {
  BANNER_CLASS_NAME,
  WIDE_ROW_CLASS_NAME,
} from "./FeaturedQuiz.constants";
import type { FeaturedQuizProps } from "./FeaturedQuiz.types";
import { FeaturedQuizDescription } from "./FeaturedQuizDescription/FeaturedQuizDescription";

export const FeaturedQuiz = ({ quiz }: FeaturedQuizProps) => (
  <div className="flex w-full flex-col gap-3">
    <div className={`grid w-full gap-4 ${WIDE_ROW_CLASS_NAME}`}>
      <QuizCard quiz={quiz} />

      <div className={BANNER_CLASS_NAME}>
        <FeaturedQuizBanner />
      </div>
    </div>

    <FeaturedQuizDescription description={quiz.description} />
  </div>
);
