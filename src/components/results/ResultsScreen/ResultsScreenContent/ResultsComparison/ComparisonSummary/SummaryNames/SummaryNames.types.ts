import type { DrawnPerson } from "@/types/comparison";

export interface SummaryNamesProps {
  taker?: DrawnPerson; // who the result of the page is. Absent = the viewer, "you"
  others: DrawnPerson[]; // everyone the taker is compared with
  onRename?: (id: string, name: string) => void; // absent = names are not changed here
}
