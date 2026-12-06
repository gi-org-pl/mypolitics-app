import { Tabs } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { QUIZ_CATEGORY_TABS } from "@/constants/quiz-filters";

import { TOOLBAR_TABS_CLASS_NAME } from "./QuizToolbarTabs.constants";
import type { QuizToolbarTabsProps } from "./QuizToolbarTabs.types";
import { toCategoryTab } from "./utils/toCategoryTab";

// The categories of the quizzes as pill tabs: every quiz, the electoral
// ones, the social ones. Athena's Tabs gives the roles and the keys (the
// arrows, Home and End); the list under them is the panel of the chosen tab,
// drawn by whoever draws the toolbar (getTabPanelIdentity).
export const QuizToolbarTabs = ({ value, onChange }: QuizToolbarTabsProps) => {
  const { t, i18n } = useLingui();

  return (
    <Tabs
      aria-label={t`Rodzaje quizów`}
      value={value}
      onValueChange={(chosen) => onChange(toCategoryTab(chosen))}
      items={QUIZ_CATEGORY_TABS.map((tab) => ({
        value: tab.value,
        label: i18n._(tab.label),
      }))}
      className={TOOLBAR_TABS_CLASS_NAME}
    />
  );
};
