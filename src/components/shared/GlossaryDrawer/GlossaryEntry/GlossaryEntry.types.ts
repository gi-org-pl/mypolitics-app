export interface GlossaryEntryProps {
  id?: string; // of the element, for what points at it
  term: string;
  text: string;
  isOpened?: boolean; // the entry the glossary was opened on: larger, on a tint, scrolled to
}
