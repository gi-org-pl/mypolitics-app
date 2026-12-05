import type { ReactNode } from "react";

export interface CategoryImportanceProps {
  value: number; // the category's importance: a preset, or any positive number from an import
  onChange: (value: number) => void;
  label?: ReactNode; // the "Znaczenie kategorii" term; the glossary term once it exists
}
