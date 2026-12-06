import type { Account } from "@/types/auth";

export interface AccountSignInGroupProps {
  account: Account;
  onSignOutEverywhere: () => void; // opens the confirmation
}
