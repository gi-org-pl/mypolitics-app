import type { SurveySlugsFailure } from "@/types/admin";

export interface AdminQuizSlugsProps {
  title?: string; // of the quiz, which the first address is proposed from
  slugs: string[]; // the slugs of the quiz, the main one first
  isSaving: boolean;
  failure?: SurveySlugsFailure; // why the last save failed
  onChange: (slugs: string[]) => Promise<boolean>; // whether it was saved
}
