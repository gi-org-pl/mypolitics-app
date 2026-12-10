import { useLingui } from "@lingui/react/macro";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { toggleItem } from "@/utils/array/toggleItem";

import { QuizFilterFooter } from "./QuizFilterFooter/QuizFilterFooter";
import { QuizFilterGroup } from "./QuizFilterGroup/QuizFilterGroup";
import type { QuizFilterSetProps } from "./QuizFilterSet.types";
import { useQuizFilterGroups } from "./utils/useQuizFilterGroups";

// The filters of a quiz list: what a quiz tells a person, its topics (when
// the list has any), how long it takes and, on a phone, the order. A choice narrows the list at once; "Wyczyść"
// takes the choices of the set back (the search and the tab stay) and the
// main button closes the set. "Tylko nierozwiązane" of the design needs the
// account's solved quizzes and is not here yet.
export const QuizFilterSet = ({
  filters,
  counts,
  resultCount,
  isSortShown,
  onChange,
  onDone,
}: QuizFilterSetProps) => {
  const { t } = useLingui();
  const groups = useQuizFilterGroups(filters, counts);

  return (
    <div className="flex flex-col gap-4">
      <QuizFilterGroup
        heading={t`Czego chcesz się dowiedzieć`}
        options={groups.resultKinds}
        onToggle={(kind) =>
          onChange({ resultKinds: toggleItem(filters.resultKinds, kind) })
        }
      />
      {groups.tags.length > 0 && (
        <QuizFilterGroup
          heading={t`Jaki temat Cię interesuje`}
          options={groups.tags}
          onToggle={(tag) => onChange({ tags: toggleItem(filters.tags, tag) })}
        />
      )}
      <QuizFilterGroup
        heading={t`Ile masz czasu`}
        options={groups.lengths}
        onToggle={(length) =>
          onChange({ lengths: toggleItem(filters.lengths, length) })
        }
      />
      {isSortShown && (
        <QuizFilterGroup
          heading={t`Sortuj`}
          options={groups.sorts}
          onToggle={(sort) => onChange({ sort })}
        />
      )}
      <QuizFilterFooter
        resultCount={resultCount}
        onClear={() =>
          onChange({
            resultKinds: DEFAULT_QUIZ_FILTERS.resultKinds,
            tags: DEFAULT_QUIZ_FILTERS.tags,
            lengths: DEFAULT_QUIZ_FILTERS.lengths,
            ...(isSortShown && { sort: DEFAULT_QUIZ_FILTERS.sort }),
          })
        }
        onDone={onDone}
      />
    </div>
  );
};
