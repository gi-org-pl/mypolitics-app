export interface EditorTitleProps {
  title: string; // in the default language; empty when there is none
  isReadOnly?: boolean; // a draft waiting for review takes no edits
  onRename: (title: string) => void;
}
