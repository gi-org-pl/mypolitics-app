import { MotionSwap } from "@/components/shared/MotionSwap/MotionSwap";
import { HOME_EDITOR_EXAMPLES } from "@/constants/home-editor-examples";

import { ExampleStory } from "./ExampleStory/ExampleStory";
import type { HomeEditorExamplesProps } from "./HomeEditorExamples.types";

// The example that is on. Another one takes its place with a story of its
// own, told from the start; the one that goes stands still and fades out.
export const HomeEditorExamples = ({
  id,
  isPlaying,
  onStoryEnd,
}: HomeEditorExamplesProps) => (
  <MotionSwap viewKey={id}>
    <ExampleStory
      example={HOME_EDITOR_EXAMPLES[id]}
      isPlaying={isPlaying}
      onEnd={onStoryEnd}
    />
  </MotionSwap>
);
