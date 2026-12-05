import { Tabs } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { EDITOR_TAB_LABELS, EDITOR_TABS } from "@/constants/editor";
import type { QuizDraftTab } from "@/types/quiz-draft";
import { EditorTabLabel } from "./EditorTabLabel/EditorTabLabel";
import { EDITOR_TABS_CLASS_NAME } from "./EditorTabs.constants";
import type { EditorTabsProps } from "./EditorTabs.types";

// Podstawy, Pytania, Wyniki - each with the neutral count of what is left on
// it. Athena's tab list, with its roles and keys; the panel is the shell's.
export const EditorTabs = ({ tab, counts, onChange }: EditorTabsProps) => {
  const { t, i18n } = useLingui();

  return (
    <Tabs
      isFullWidth
      aria-label={t`Części quizu`}
      value={tab}
      // Athena reports the value of one of the items given above.
      onValueChange={(chosen) => onChange(chosen as QuizDraftTab)}
      items={EDITOR_TABS.map((each) => ({
        value: each,
        label: (
          <EditorTabLabel
            label={i18n._(EDITOR_TAB_LABELS[each])}
            count={counts[each]}
          />
        ),
      }))}
      className={EDITOR_TABS_CLASS_NAME}
    />
  );
};
