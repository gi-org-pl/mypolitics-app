import { Trans } from "@lingui/react/macro";

import { ADMIN_PANEL_TABS } from "@/constants/admin";

import type { AdminShellProps } from "./AdminShell.types";
import { AdminShellTabs } from "./AdminShellTabs/AdminShellTabs";

// The moderation panel: its heading, the tabs of the parts the moderator has
// - the quizzes to review, their statistics, and the accounts for an admin -
// and the part that is open. A moderator with one part gets it without tabs.
export const AdminShell = ({
  tab,
  tabs = ADMIN_PANEL_TABS.admin,
  onTabChange,
  children,
}: AdminShellProps) => (
  <div className="flex w-full flex-col gap-4 text-gi-primary md:gap-6">
    <h1 className="font-(family-name:--font-family-poppins) text-2xl leading-tight font-bold md:text-[32px]">
      <Trans>Moderacja</Trans>
    </h1>
    {tabs.length > 1 ? (
      <AdminShellTabs tab={tab} tabs={tabs} onTabChange={onTabChange}>
        {children}
      </AdminShellTabs>
    ) : (
      <div>{children}</div>
    )}
  </div>
);
