import type { LocalResult, Survey } from "@/types/survey";

export interface PreviewResultProps {
  draftId: string; // for the way to the Wyniki tab when there is nothing to show
  survey: Survey; // the quiz the run was taken in
  result: LocalResult;
}
