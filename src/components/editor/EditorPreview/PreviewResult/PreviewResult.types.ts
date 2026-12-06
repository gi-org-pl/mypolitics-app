import type { LocalResult } from "@/types/survey";

export interface PreviewResultProps {
  draftId: string; // for the way to the Wyniki tab when there is nothing to show
  result: LocalResult;
}
