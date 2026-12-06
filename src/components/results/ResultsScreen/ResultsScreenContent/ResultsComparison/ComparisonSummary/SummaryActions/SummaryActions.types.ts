export interface SummaryActionsProps {
  isLinkCopied?: boolean; // the link was just copied: the control says so in place
  onSaveLink?: () => void; // absent = no link to save
  endLabel?: string; // what the control that ends the comparison says. Absent = it ends the comparison
  onEnd: () => void; // the control that ends the comparison
}
