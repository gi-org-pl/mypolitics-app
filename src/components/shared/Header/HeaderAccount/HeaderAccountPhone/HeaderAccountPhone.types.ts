import type { Account } from "@/types/auth";

export interface HeaderAccountPhoneProps {
  account: Account;
  onNavigate?: () => void; // closes the phone menu
}
