import type { ReactNode } from "react";

// One fact of the band: its icon and its text.
export interface EduBandFact {
  key: string;
  icon: string; // the address of its icon
  label: string;
}

export interface EduBandProps {
  slug: string; // seeds the background picture
  title: string; // the page's heading of the first level
  lead: ReactNode;
  facts: EduBandFact[];
  action?: ReactNode; // the page's first action, white
}
