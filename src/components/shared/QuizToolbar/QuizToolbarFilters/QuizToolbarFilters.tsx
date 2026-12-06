import { useLingui } from "@lingui/react/macro";

import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { countActiveQuizFilters } from "@/utils/quiz-filters/countActiveQuizFilters";

import { QuizFilterPopover } from "./QuizFilterPopover/QuizFilterPopover";
import { QuizFilterSet } from "./QuizFilterSet/QuizFilterSet";
import { QuizFilterSheet } from "./QuizFilterSheet/QuizFilterSheet";
import type { QuizToolbarFiltersProps } from "./QuizToolbarFilters.types";
import { QuizToolbarFiltersButton } from "./QuizToolbarFiltersButton/QuizToolbarFiltersButton";
import { useFiltersDisclosure } from "./utils/useFiltersDisclosure";

// "Filtry" and the filters it opens: a panel under the button from the
// tablet up, a sheet from the bottom edge on a phone, where the order is
// among the filters too. The set is the same in both.
export const QuizToolbarFilters = ({
  filters,
  counts,
  resultCount,
  onChange,
}: QuizToolbarFiltersProps) => {
  const { t } = useLingui();
  const disclosure = useFiltersDisclosure();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const set = (
    <QuizFilterSet
      filters={filters}
      counts={counts}
      resultCount={resultCount}
      isSortShown={isPhone}
      onChange={onChange}
      onDone={disclosure.finish}
    />
  );

  return (
    <div className="relative md:ml-auto">
      <QuizToolbarFiltersButton
        ref={disclosure.buttonRef}
        count={countActiveQuizFilters(filters)}
        isOpen={disclosure.isOpen}
        controls={disclosure.id}
        onClick={disclosure.toggle}
      />
      {disclosure.isOpen &&
        (isPhone ? (
          <QuizFilterSheet id={disclosure.id} onClose={disclosure.close}>
            {set}
          </QuizFilterSheet>
        ) : (
          <QuizFilterPopover
            id={disclosure.id}
            label={t`Filtry`}
            buttonRef={disclosure.buttonRef}
            onClose={disclosure.close}
          >
            {set}
          </QuizFilterPopover>
        ))}
    </div>
  );
};
