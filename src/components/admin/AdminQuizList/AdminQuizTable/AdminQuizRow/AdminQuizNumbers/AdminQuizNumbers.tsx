import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { NUMBER_COLUMN_CLASS_NAMES } from "./AdminQuizNumbers.constants";
import type { AdminQuizNumbersProps } from "./AdminQuizNumbers.types";

// How many questions the quiz has and how many times it was solved, written
// as on the cards of the app. Each has its column on a wide screen; below it
// they stand together, each with its icon.
export const AdminQuizNumbers = ({
  questionCount = 0,
  takers,
}: AdminQuizNumbersProps) => {
  const facts = useQuizCatalogueFacts({ questionCount, takers });

  return (
    <div className="flex shrink-0 items-center gap-2.5 xl:contents">
      {facts.map(({ key, icon, label, accessibleLabel }) => (
        <span
          key={key}
          title={accessibleLabel}
          className={`flex items-center gap-1 tabular-nums max-xl:pointer-fine:relative max-xl:pointer-fine:z-10 xl:row-start-1 xl:justify-self-end ${NUMBER_COLUMN_CLASS_NAMES[key]}`}
        >
          <span
            aria-hidden="true"
            className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain xl:hidden forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(icon)}
          />
          <span aria-hidden="true">{label}</span>
          <span className="sr-only">{accessibleLabel}</span>
        </span>
      ))}
    </div>
  );
};
