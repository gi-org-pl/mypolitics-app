import { Tabs } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { ADMIN_TABS } from "@/constants/admin";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";

import type { AdminShellTabsProps } from "./AdminShellTabs.types";

// The tabs of the parts of the panel the moderator has, in their order, and
// the part that is open, as the panel of its tab.
export const AdminShellTabs = ({
  tab,
  tabs,
  onTabChange,
  children,
}: AdminShellTabsProps) => {
  const { t, i18n } = useLingui();
  const panel = getTabPanelIdentity(tab);
  const entries = ADMIN_TABS.filter((entry) => tabs.includes(entry.id));

  return (
    <>
      <Tabs
        aria-label={t`Części panelu`}
        value={tab}
        onValueChange={(value) => {
          const chosen = entries.find((entry) => entry.id === value);

          if (chosen) onTabChange(chosen.id);
        }}
        items={entries.map((entry) => ({
          value: entry.id,
          label: i18n._(entry.label),
        }))}
      />
      <div role="tabpanel" id={panel.id} aria-labelledby={panel.labelledBy}>
        {children}
      </div>
    </>
  );
};
