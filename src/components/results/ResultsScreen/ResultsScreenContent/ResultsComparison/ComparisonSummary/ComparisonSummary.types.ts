import type {
  ComparisonCounts,
  ComparisonMode,
  DrawnPerson,
} from "@/types/comparison";

export interface ComparisonSummaryProps {
  mode: ComparisonMode;
  others: DrawnPerson[]; // everyone the taker is compared with, in the order they were added
  taker?: DrawnPerson; // who the result of the page is, when it is not the viewer's: a person of a link. Absent = the viewer, "you"
  score?: number; // the overall agreement, 0-100. Absent = no question can be compared
  counts: ComparisonCounts; // what the score is counted from
  isLinkCopied?: boolean; // the link was just copied: the control says so in place
  onAdd?: () => void; // absent = no place for one more person
  onRename?: (id: string, name: string) => void; // absent = names are not changed here. An empty name gives the default one back
  onRemove?: (id: string) => void; // absent = nobody is taken out here. Offered in a group only
  onSaveLink?: () => void; // absent = no link to save, as for an orientation
  onEnd: () => void; // the control that ends the comparison
  endLabel?: string; // what the control that ends it says. Absent = it ends the comparison
}
