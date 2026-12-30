import { QuizFilterSheet } from "@/components/shared/QuizFilterSheet/QuizFilterSheet";
import { QuizToolbarFiltersButton } from "@/components/shared/QuizToolbarFiltersButton/QuizToolbarFiltersButton";
import { countActiveAdminQuizFilters } from "@/utils/admin/quiz-list/countActiveAdminQuizFilters";
import { useFiltersDisclosure } from "@/utils/dom/useFiltersDisclosure";

import { AdminQuizFilterSet } from "./AdminQuizFilterSet/AdminQuizFilterSet";
import type { AdminQuizToolbarFiltersProps } from "./AdminQuizToolbarFilters.types";

// The filters of a phone: a button that opens them and the order in a sheet.
export const AdminQuizToolbarFilters = ({
  filters,
  ...props
}: AdminQuizToolbarFiltersProps) => {
  const disclosure = useFiltersDisclosure();

  return (
    <div className="md:hidden">
      <QuizToolbarFiltersButton
        ref={disclosure.buttonRef}
        count={countActiveAdminQuizFilters(filters)}
        isOpen={disclosure.isOpen}
        controls={disclosure.id}
        onClick={disclosure.toggle}
      />
      {disclosure.isOpen && (
        <QuizFilterSheet id={disclosure.id} onClose={disclosure.close}>
          <AdminQuizFilterSet
            {...props}
            filters={filters}
            onDone={disclosure.finish}
          />
        </QuizFilterSheet>
      )}
    </div>
  );
};
