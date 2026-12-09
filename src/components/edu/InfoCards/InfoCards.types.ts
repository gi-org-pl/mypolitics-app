import type { ReactNode } from "react";

import type { EduCardItem } from "@/types/edu";

// One point of a section of cards: an icon, a heading and a sentence.
export type InfoCardsItem = EduCardItem;

export interface InfoCardsProps {
  heading: ReactNode;
  items: InfoCardsItem[];
  columns?: 2 | 3; // from the wide breakpoint. Default 3
  isBare?: boolean; // no band and column of its own: it sits in a page column that has them
}
