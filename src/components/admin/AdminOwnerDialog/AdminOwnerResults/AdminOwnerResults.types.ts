import type { OwnerSearchState } from "@/types/admin";

export interface AdminOwnerResultsProps {
  results: OwnerSearchState;
  selectedId?: string;
  onSelect: (accountId: string) => void;
}
