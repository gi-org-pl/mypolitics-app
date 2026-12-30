import type { HomeEditorExampleId } from "@/types/home-editor-example";

export interface HomeEditorExamplesProps {
  id: HomeEditorExampleId; // the example that is on
  isPlaying: boolean; // its story may move on
  onStoryEnd: (id: HomeEditorExampleId) => void;
}
