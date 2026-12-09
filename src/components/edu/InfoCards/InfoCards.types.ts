import type { MessageDescriptor } from "@lingui/core";
import type { ReactNode } from "react";

import type { LegalSummaryIconName } from "@/types/legal";

// One point of a section of cards: an icon, a heading and a sentence.
export interface InfoCardsItem {
  id: string;
  icon: LegalSummaryIconName;
  heading: MessageDescriptor;
  text: MessageDescriptor;
}

export interface InfoCardsProps {
  heading: ReactNode;
  items: InfoCardsItem[];
  columns?: 2 | 3; // from the wide breakpoint. Default 3
  isBare?: boolean; // no band and column of its own: it sits in a page column that has them
}
