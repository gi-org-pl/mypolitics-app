import { useLingui } from "@lingui/react/macro";

import { QuizFilterFooter } from "@/components/shared/QuizFilterFooter/QuizFilterFooter";
import { QuizFilterGroup } from "@/components/shared/QuizFilterGroup/QuizFilterGroup";
import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { toggleItem } from "@/utils/array/toggleItem";

import type { QuizFilterSetProps } from "./QuizFilterSet.types";

// The filters of a quiz list that a phone keeps in its sheet: what the
// result shows, how long the quiz takes and the order. A choice narrows the
// list at once; "Wyczyść" takes the choices of the set back (the search and
// the topic stay) and the main button closes the set. "Tylko nierozwiązane"
// of the design needs the account's solved quizzes and is not here yet.
export const QuizFilterSet = ({
  filters,
  groups,
  resultCount,
  onChange,
  onDone,
}: QuizFilterSetProps) => {
  const { t } = useLingui();
  const { resultKinds, lengths, sort } = DEFAULT_QUIZ_FILTERS;

  return (
    <div className="flex flex-col gap-4">
      <QuizFilterGroup
        heading={t`Wynik`}
        options={groups.resultKinds}
        onToggle={(kind) =>
          onChange({ resultKinds: toggleItem(filters.resultKinds, kind) })
        }
      />
      <QuizFilterGroup
        heading={t`Czas`}
        options={groups.lengths}
        onToggle={(length) =>
          onChange({ lengths: toggleItem(filters.lengths, length) })
        }
      />
      <QuizFilterGroup
        heading={t`Sortuj`}
        options={groups.sorts}
        onToggle={(value) => onChange({ sort: value })}
      />
      <QuizFilterFooter
        resultCount={resultCount}
        onClear={() => onChange({ resultKinds, lengths, sort })}
        onDone={onDone}
      />
    </div>
  );
};
