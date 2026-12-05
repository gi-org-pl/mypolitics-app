export interface SummaryActionsProps {
  isLinkCopied?: boolean; // the link was just copied: the control says so in place
  onSaveLink?: () => void; // absent = no link to save
  onEnd: () => void; // the control that ends the comparison
}
