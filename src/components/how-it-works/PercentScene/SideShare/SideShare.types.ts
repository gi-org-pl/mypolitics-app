import type { HolidayEntry } from "@/types/how-it-works";

export interface SideShareProps {
  entry: HolidayEntry;
  longest: number; // the most points any side can get: the full width
  isPercent: boolean; // the row takes the full width and shows its percent
}
