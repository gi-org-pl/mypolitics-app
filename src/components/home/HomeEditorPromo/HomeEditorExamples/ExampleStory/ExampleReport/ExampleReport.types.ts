import type { HomeEditorPerson } from "@/types/home-editor-example";
import type { Orientation } from "@/types/orientation";

export interface ExampleReportProps {
  orientations: Orientation[];
  people: readonly HomeEditorPerson[];
  isShown: boolean;
}
