import type { HomeEditorExampleId } from "@/types/home-editor-example";

export interface HomeEditorTabsProps {
  chosenId: HomeEditorExampleId;
  onChoose: (id: HomeEditorExampleId) => void;
  onFocus: () => void; // the visitor reached the tabs with the keyboard or pressed one
}
