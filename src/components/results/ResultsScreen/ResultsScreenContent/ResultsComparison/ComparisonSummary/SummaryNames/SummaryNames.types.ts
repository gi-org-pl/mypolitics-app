import type { DrawnPerson } from "@/types/comparison";

export interface SummaryNamesProps {
  others: DrawnPerson[]; // everyone the taker is compared with
  onRename?: (id: string, name: string) => void; // absent = names are not changed here
}
