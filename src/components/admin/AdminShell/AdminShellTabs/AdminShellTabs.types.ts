import type { ReactNode } from "react";

import type { AdminTab } from "@/types/admin";

export interface AdminShellTabsProps {
  tab: AdminTab; // the part that is open
  tabs: AdminTab[]; // the parts the moderator has
  onTabChange: (tab: AdminTab) => void;
  children: ReactNode; // the open part
}
