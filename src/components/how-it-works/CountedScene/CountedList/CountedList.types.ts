import type { ReactNode } from "react";

export interface CountedListProps {
  title: ReactNode;
  icon: string; // the address of the mark of every item
  items: string[];
}
