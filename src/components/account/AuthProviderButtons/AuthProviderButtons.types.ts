import type { IdentityProvider } from "@/types/auth";

export interface AuthProviderButtonsProps {
  waitingFor?: IdentityProvider; // the page is leaving for this one
  isDisabled?: boolean; // another sign-in is on its way
  onSelect: (provider: IdentityProvider) => void;
}
