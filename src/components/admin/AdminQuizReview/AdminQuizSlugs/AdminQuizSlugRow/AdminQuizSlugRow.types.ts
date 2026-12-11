export interface AdminQuizSlugRowProps {
  slug: string;
  isMain: boolean; // the first slug, which links to the quiz use
  isDisabled: boolean; // while a save of the slugs runs
  onMakeMain: () => void;
  onRemove: () => void;
}
