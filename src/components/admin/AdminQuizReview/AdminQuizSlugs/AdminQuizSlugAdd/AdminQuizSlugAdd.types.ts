export interface AdminQuizSlugAddProps {
  slugs: string[]; // the slugs the quiz has, the main one first
  isSaving: boolean;
  onAdd: (slug: string) => Promise<boolean>; // whether it was saved
}
