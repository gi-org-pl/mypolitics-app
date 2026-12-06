import type { AdminTab } from "@/types/admin";

const ACCOUNTS_PATH = /^\/admin\/accounts(?:\/|$)/;

// The tab of the panel an address belongs to.
export const toAdminTab = (pathname: string): AdminTab =>
  ACCOUNTS_PATH.test(pathname) ? "accounts" : "quizzes";
