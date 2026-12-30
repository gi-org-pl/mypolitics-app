import type { Ref } from "react";

import type { HolidayEntry } from "@/types/how-it-works";

export interface ScoreTrayProps {
  entry: HolidayEntry;
  slotsRef: Ref<HTMLElement>; // where the points of an answer land
}
