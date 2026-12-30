import { useLingui } from "@lingui/react/macro";

import { QuizToolbarMenu } from "@/components/shared/QuizToolbarMenu/QuizToolbarMenu";
import { toggleItem } from "@/utils/array/toggleItem";

import type { AdminQuizToolbarMenusProps } from "./AdminQuizToolbarMenus.types";

// The filters of the panel's list from the tablet up, a menu for each.
export const AdminQuizToolbarMenus = ({
  filters: { topics, specialTags, types, gaps },
  groups,
  onChange,
}: AdminQuizToolbarMenusProps) => {
  const { t } = useLingui();

  return (
    <div className="flex w-full flex-wrap gap-2 max-md:hidden">
      <QuizToolbarMenu
        label={t`Temat`}
        options={groups.topics}
        isAtStart
        onToggle={(topic) => onChange({ topics: toggleItem(topics, topic) })}
      />
      <QuizToolbarMenu
        label={t`Oznaczenie`}
        options={groups.specialTags}
        isAtStart
        onToggle={(tag) =>
          onChange({ specialTags: toggleItem(specialTags, tag) })
        }
      />
      <QuizToolbarMenu
        label={t`Rodzaj`}
        options={groups.types}
        isAtStart
        onToggle={(type) => onChange({ types: toggleItem(types, type) })}
      />
      <QuizToolbarMenu
        label={t`Brakuje`}
        options={groups.gaps}
        isAtStart
        onToggle={(gap) => onChange({ gaps: toggleItem(gaps, gap) })}
      />
    </div>
  );
};
