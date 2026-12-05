import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { DifferenceFilter } from "@/types/comparison";

import { FILTER_ORDER } from "./QuestionFilter.constants";
import type { QuestionFilterProps } from "./QuestionFilter.types";

// Which questions the list shows: the differences, the agreements or all of
// them, as three pills with their counts; the one chosen is pressed.
export const QuestionFilter = ({
  filter,
  counts,
  onChange,
}: QuestionFilterProps) => {
  const { t } = useLingui();
  const labels: Record<DifferenceFilter, string> = {
    [DifferenceFilter.Difference]: t`Różnice ${counts[DifferenceFilter.Difference]}`,
    [DifferenceFilter.Agreement]: t`Zgodne ${counts[DifferenceFilter.Agreement]}`,
    [DifferenceFilter.All]: t`Wszystkie ${counts[DifferenceFilter.All]}`,
  };

  return (
    <div
      role="group"
      aria-label={t`Które pytania`}
      className="flex min-w-0 flex-wrap gap-1 rounded-full bg-gi-ash p-1"
    >
      {FILTER_ORDER.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === filter}
          className={`h-8 cursor-pointer rounded-full px-3 text-sm leading-5 font-bold whitespace-nowrap text-gi-primary ${option === filter ? "bg-white" : "hover:bg-gi-ash-hover"} ${FOCUS_CLASS_NAME}`}
          onClick={() => onChange(option)}
        >
          {labels[option]}
        </button>
      ))}
    </div>
  );
};
