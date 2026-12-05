export interface EditorConflictModalProps {
  isOpen: boolean;
  onReload: () => void; // drop this tab's version for the stored one
  onExport: () => void; // keep this tab's version as a file first
}
