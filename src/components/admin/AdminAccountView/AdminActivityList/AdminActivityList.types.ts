import type { ReactNode } from "react";

import type { AdminAccountActivityState } from "@/types/admin";

export interface AdminActivityListProps<Item> {
  state: AdminAccountActivityState<Item>;
  loadingLabel: string; // what the grey rows say while a page is read
  emptyText: string; // the one line when there is nothing
  pagesLabel: string; // the name of the pages
  getKey: (item: Item) => string;
  renderItem: (item: Item) => ReactNode; // the content of one row
  onPageChange: (page: number) => void;
  onRetry: () => void;
}
