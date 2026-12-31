import { QuizFunding } from "@/components/quiz/QuizFunding/QuizFunding";

import type { SurveyPageFrameProps } from "./SurveyPageFrame.types";

// The column of the questionnaire page and the marking of the programmes that
// paid for the quiz, directly above the footer as on the quiz's landing page.
// The column takes the height the page leaves over (`data-fills-main`,
// root.tsx), so the marking ends at the footer on a short screen too.
export const SurveyPageFrame = ({
  columnClassName,
  fundingTags,
  children,
}: SurveyPageFrameProps) => (
  <>
    <div data-fills-main className="w-full shrink-0 grow">
      <div className={columnClassName}>{children}</div>
    </div>
    <QuizFunding tags={fundingTags} />
  </>
);
