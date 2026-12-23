import { plural } from "@lingui/core/macro";
import { Trans, useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { QuizListActiveFilterChip } from "./QuizListActiveFilterChip/QuizListActiveFilterChip";
import type { QuizListActiveFiltersProps } from "./QuizListActiveFilters.types";
import { toActiveQuizFilters } from "./utils/toActiveQuizFilters";

// The chosen options of the filters under the toolbar: a removable chip per
// option, "Wyczyść filtry", which takes all of them back, and how many
// quizzes the list holds. Nothing while no option is chosen. The count is
// announced by the list itself, so here it is only shown. A pressed chip goes
// away, so the focus moves to the one beside it; taking the last one back is
// clearing them all, after which the list takes care of the focus.
export const QuizListActiveFilters = ({
  filters,
  count,
  onChange,
  onClear,
}: QuizListActiveFiltersProps) => {
  const { t, i18n } = useLingui();
  const listRef = useRef<HTMLUListElement>(null);
  const active = toActiveQuizFilters(filters);

  if (active.length === 0) return null;

  const remove = (index: number) => {
    if (active.length === 1) {
      onClear();
      return;
    }

    const chips = listRef.current?.querySelectorAll("button");

    (chips?.[index + 1] ?? chips?.[index - 1])?.focus();
    onChange(active[index].removal);
  };

  return (
    <div className="flex w-full flex-wrap items-center gap-x-3 gap-y-2">
      <ul
        ref={listRef}
        aria-label={t`Wybrane filtry`}
        className="flex flex-wrap gap-2"
      >
        {active.map(({ key, group, option }, index) => (
          <li key={key}>
            <QuizListActiveFilterChip
              label={`${i18n._(group)}: ${i18n._(option)}`}
              onRemove={() => remove(index)}
            />
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onClear}
        className={`text-sm leading-5 font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Wyczyść filtry</Trans>
      </button>
      <span aria-hidden="true" className="text-sm leading-5 text-gi-dark-gray">
        {t({
          message: plural(count, {
            one: "# quiz",
            few: "# quizy",
            many: "# quizów",
            other: "# quizu",
          }),
        })}
      </span>
    </div>
  );
};
