import { ADMIN_TAB_PATHS, ADMIN_TABS } from "@/constants/admin";
import type { AdminTab } from "@/types/admin";

// The tab of the panel an address belongs to; the quizzes, when it is of
// none.
export const toAdminTab = (pathname: string): AdminTab =>
  ADMIN_TABS.find(({ id }) =>
    `${pathname}/`.startsWith(`${ADMIN_TAB_PATHS[id]}/`),
  )?.id ?? "quizzes";
