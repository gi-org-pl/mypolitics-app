import type {
  HomeEditorOrientation,
  HomeEditorPerson,
} from "@/types/home-editor-example";

export interface ExamplePersonProps {
  person: HomeEditorPerson;
  orientation?: HomeEditorOrientation; // the one the person's answers point to
  index: number; // the place in the group before the walk
  hasAnswered: boolean; // the person's orientation shows
  isInPlace: boolean; // the person stands in the result
}
