import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { QuizOrientationCard } from "../QuizOrientationCard/QuizOrientationCard";
import {
  ORIENTATION_PREVIEW_COUNT,
  ORIENTATION_PREVIEW_SLACK,
} from "../QuizOrientations.constants";
import { getTellingDetails } from "../utils/getTellingDetails";
import type { QuizOrientationListProps } from "./QuizOrientationList.types";
import { useShowAll } from "./utils/useShowAll";

// Orientations as cards in one to four columns, the last row centred. A long
// list starts with its first rows and a button that shows the rest.
export const QuizOrientationList = ({
  orientations,
  onOpen,
}: QuizOrientationListProps) => {
  const { t } = useLingui();
  const { isOpen, listRef, showAll } = useShowAll(ORIENTATION_PREVIEW_COUNT);
  const total = orientations.length;
  const isCut =
    !isOpen && total > ORIENTATION_PREVIEW_COUNT + ORIENTATION_PREVIEW_SLACK;
  const shown = isCut
    ? orientations.slice(0, ORIENTATION_PREVIEW_COUNT)
    : orientations;

  return (
    <div className="flex w-full min-w-0 flex-col gap-8">
      <ul
        ref={listRef}
        tabIndex={-1}
        className="flex w-full min-w-0 flex-wrap justify-center gap-2 outline-none md:gap-3"
      >
        {shown.map((orientation) => (
          <li
            key={orientation.id}
            className="flex w-full min-w-0 md:w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-1.5rem)/3)] xl:w-[calc((100%-2.25rem)/4)]"
          >
            <QuizOrientationCard
              orientation={orientation}
              onOpen={
                getTellingDetails(orientation)
                  ? () => onOpen(orientation)
                  : undefined
              }
            />
          </li>
        ))}
      </ul>
      {isCut && (
        <Button
          type="outlined"
          variant="primary"
          onClick={showAll}
          className={`h-13 w-full px-6 text-base leading-none font-bold md:w-auto md:self-center ${FOCUS_CLASS_NAME}`}
        >
          {t`Pokaż wszystkie (${total})`}
        </Button>
      )}
    </div>
  );
};
