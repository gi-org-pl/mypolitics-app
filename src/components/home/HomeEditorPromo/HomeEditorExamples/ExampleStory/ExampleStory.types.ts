import type {
  HomeEditorExample,
  HomeEditorExampleId,
} from "@/types/home-editor-example";

export interface ExampleStoryProps {
  example: HomeEditorExample;
  isPlaying: boolean;
  onEnd: (id: HomeEditorExampleId) => void; // everything has been shown
}
