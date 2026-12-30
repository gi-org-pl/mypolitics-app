import type { HomeEditorStage } from "@/types/home-editor-example";
import type { Orientation } from "@/types/orientation";

export interface ExampleStageProps<
  Kind extends HomeEditorStage["kind"] = HomeEditorStage["kind"],
> {
  stage: Extract<HomeEditorStage, { kind: Kind }>;
  orientations: Orientation[];
  hasResults: boolean; // the people are on their way to their places
}
