import type { ReactNode } from "react";

import type { AdminTab } from "@/types/admin";

export interface AdminShellProps {
  tab: AdminTab; // the part that is open
  onTabChange: (tab: AdminTab) => void;
  children: ReactNode; // the open part
}
