import quizIcon from "@/assets/icons/quiz.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { SITE_NAME } from "./ShortResultsBranding.constants";

interface ShortResultsBrandingProps {
  quizName: string;
  isStacked: boolean; // it shares its line with the traits
}

// Where the picture comes from: the site, and the quiz a step quieter. It is on
// every card.
export const ShortResultsBranding = ({
  quizName: rawQuizName,
  isStacked,
}: ShortResultsBrandingProps) => {
  const quizName = toSingleLine(rawQuizName);

  return (
    <div
      data-testid="short-results-branding"
      className={`flex px-4 py-3 ${isStacked ? "w-60 shrink-0 flex-col gap-2" : "w-full items-center justify-between gap-6"}`}
    >
      <p className="shrink-0 text-lg leading-6 font-bold">{SITE_NAME}</p>
      {quizName && isStacked && <span className="h-px w-8 bg-gi-primary/30" />}
      {quizName && (
        <p className="flex min-w-0 items-center gap-2 text-base leading-5 font-bold text-gi-primary/80">
          <span
            className={`h-3 w-4 mask-contain ${ICON_MASK_CLASS_NAME}`}
            style={getIconMaskStyle(quizIcon)}
          />
          <span className="min-w-0 wrap-break-word">{quizName}</span>
        </p>
      )}
    </div>
  );
};
