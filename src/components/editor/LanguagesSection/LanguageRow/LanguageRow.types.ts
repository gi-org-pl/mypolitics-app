export interface LanguageRowProps {
  code: string; // ISO 639-1
  isDefault: boolean; // marked as the main language, and it cannot be removed
  onRemove: () => void;
}
