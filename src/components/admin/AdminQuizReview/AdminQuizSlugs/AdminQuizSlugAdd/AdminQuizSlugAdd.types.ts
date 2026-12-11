export interface AdminQuizSlugAddProps {
  slugs: string[]; // the slugs the quiz has, the main one first
  proposal: string; // what the field starts with
  isSaving: boolean;
  onAdd: (slug: string) => Promise<boolean>; // whether it was saved
}
