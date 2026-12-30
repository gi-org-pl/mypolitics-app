import { useLingui } from "@lingui/react/macro";

import { PillTabs } from "@/components/shared/PillTabs/PillTabs";
import { ADMIN_QUIZ_PARTS } from "@/constants/admin-quiz-view";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";

import type { AdminQuizPartsProps } from "./AdminQuizParts.types";

// The parts of one quiz as tabs, and the open one as the panel of its tab.
export const AdminQuizParts = ({
  part,
  onChange,
  children,
}: AdminQuizPartsProps) => {
  const { t, i18n } = useLingui();
  const panel = getTabPanelIdentity(part);

  return (
    <div className="flex flex-col gap-6">
      <div className="w-full md:w-110">
        <PillTabs
          isCompact
          label={t`Części quizu`}
          tabs={ADMIN_QUIZ_PARTS.map(({ value, label }) => ({
            value,
            label: i18n._(label),
          }))}
          value={part}
          onChange={onChange}
        />
      </div>
      <div role="tabpanel" id={panel.id} aria-labelledby={panel.labelledBy}>
        {children}
      </div>
    </div>
  );
};
