export interface AdminQuizSlugSuggestionProps {
  slug: string; // the address proposed, not yet added
  isDisabled: boolean;
  onAdd: () => void;
}
