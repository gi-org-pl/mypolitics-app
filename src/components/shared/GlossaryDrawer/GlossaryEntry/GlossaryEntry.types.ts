export interface GlossaryEntryProps {
  term: string;
  text: string;
  isOpened?: boolean; // the entry the glossary was opened on: larger, on a tint, scrolled to
}
