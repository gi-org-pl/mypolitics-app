import { useLingui } from "@lingui/react/macro";

import { QuizFilterFooter } from "@/components/shared/QuizFilterFooter/QuizFilterFooter";
import { QuizFilterGroup } from "@/components/shared/QuizFilterGroup/QuizFilterGroup";
import {
  DEFAULT_ADMIN_QUIZ_FILTERS,
  NO_ADMIN_QUIZ_FILTERS,
} from "@/constants/admin-quizzes";
import { toggleItem } from "@/utils/array/toggleItem";

import type { AdminQuizFilterSetProps } from "./AdminQuizFilterSet.types";

// The filters and the order of the panel's list in the sheet of a phone. A
// choice narrows the list at once; clearing keeps the status and the search.
export const AdminQuizFilterSet = ({
  filters: { topics, specialTags, types, gaps },
  groups,
  resultCount,
  onChange,
  onDone,
}: AdminQuizFilterSetProps) => {
  const { t } = useLingui();

  return (
    <div className="flex flex-col gap-4">
      <QuizFilterGroup
        heading={t`Temat`}
        options={groups.topics}
        onToggle={(topic) => onChange({ topics: toggleItem(topics, topic) })}
      />
      <QuizFilterGroup
        heading={t`Oznaczenie`}
        options={groups.specialTags}
        onToggle={(tag) =>
          onChange({ specialTags: toggleItem(specialTags, tag) })
        }
      />
      <QuizFilterGroup
        heading={t`Rodzaj`}
        options={groups.types}
        onToggle={(type) => onChange({ types: toggleItem(types, type) })}
      />
      <QuizFilterGroup
        heading={t`Brakuje`}
        options={groups.gaps}
        onToggle={(gap) => onChange({ gaps: toggleItem(gaps, gap) })}
      />
      <QuizFilterGroup
        heading={t`Sortuj`}
        options={groups.sorts}
        onToggle={(sort) => onChange({ sort })}
      />
      <QuizFilterFooter
        resultCount={resultCount}
        onClear={() =>
          onChange({
            ...NO_ADMIN_QUIZ_FILTERS,
            sort: DEFAULT_ADMIN_QUIZ_FILTERS.sort,
          })
        }
        onDone={onDone}
      />
    </div>
  );
};
