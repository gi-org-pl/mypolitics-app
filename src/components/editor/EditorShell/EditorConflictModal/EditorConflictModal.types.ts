export interface EditorConflictModalProps {
  isOpen: boolean;
  isFromAccount?: boolean; // another device changed the account's copy, not another tab
  isReloadFailed?: boolean; // the last load could not read the draft
  onReload: () => void; // drop this tab's version for the stored one, or the account's
  onExport: () => void; // keep this tab's version as a file first
}
