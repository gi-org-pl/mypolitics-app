import { QuizFilterSheet } from "@/components/shared/QuizFilterSheet/QuizFilterSheet";
import { QuizToolbarFiltersButton } from "@/components/shared/QuizToolbarFiltersButton/QuizToolbarFiltersButton";
import { useFiltersDisclosure } from "@/utils/dom/useFiltersDisclosure";
import { countActiveQuizFilters } from "@/utils/quiz-filters/countActiveQuizFilters";

import { QuizFilterSet } from "./QuizFilterSet/QuizFilterSet";
import type { QuizToolbarFiltersProps } from "./QuizToolbarFilters.types";

// "Filtry" of a phone, where the toolbar has no room for its menus: a button
// that opens the filters and the order in a sheet from the bottom edge.
export const QuizToolbarFilters = ({
  filters,
  groups,
  resultCount,
  onChange,
}: QuizToolbarFiltersProps) => {
  const disclosure = useFiltersDisclosure();

  return (
    <div className="md:hidden">
      <QuizToolbarFiltersButton
        ref={disclosure.buttonRef}
        count={countActiveQuizFilters(filters)}
        isOpen={disclosure.isOpen}
        controls={disclosure.id}
        onClick={disclosure.toggle}
      />
      {disclosure.isOpen && (
        <QuizFilterSheet id={disclosure.id} onClose={disclosure.close}>
          <QuizFilterSet
            filters={filters}
            groups={groups}
            resultCount={resultCount}
            onChange={onChange}
            onDone={disclosure.finish}
          />
        </QuizFilterSheet>
      )}
    </div>
  );
};
