import type { ReactNode } from "react";

export interface LanguagesSectionProps {
  languages: { default: string; supported: readonly string[] }; // the quiz's `languages`
  title?: ReactNode; // the section's title; the editor passes the glossary term of the languages
  onAdd: (code: string) => void; // adds the language to `supported`
  onRemove: (code: string) => void; // after the confirmation; never the default language
}
