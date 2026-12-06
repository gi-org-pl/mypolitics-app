import { Tabs } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { ADMIN_TABS } from "@/constants/admin";
import type { AdminTab } from "@/types/admin";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";

import type { AdminShellProps } from "./AdminShell.types";

// The moderation panel: its heading, the tabs of its parts - the quizzes to
// review and the accounts - and the part that is open, as the panel of its
// tab.
export const AdminShell = ({ tab, onTabChange, children }: AdminShellProps) => {
  const { t, i18n } = useLingui();
  const panel = getTabPanelIdentity(tab);

  return (
    <div className="flex w-full flex-col gap-4 text-gi-primary md:gap-6">
      <h1 className="font-(family-name:--font-family-poppins) text-2xl leading-tight font-bold md:text-[32px]">
        <Trans>Moderacja</Trans>
      </h1>
      <Tabs
        aria-label={t`Części panelu`}
        value={tab}
        onValueChange={(value) => {
          const chosen = ADMIN_TABS.find((entry) => entry.id === value);

          if (chosen) onTabChange(chosen.id as AdminTab);
        }}
        items={ADMIN_TABS.map((entry) => ({
          value: entry.id,
          label: i18n._(entry.label),
        }))}
      />
      <div role="tabpanel" id={panel.id} aria-labelledby={panel.labelledBy}>
        {children}
      </div>
    </div>
  );
};
