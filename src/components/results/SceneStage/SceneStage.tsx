import { useContext } from "react";

import { AuthorNote } from "@/components/results/AuthorNote/AuthorNote";
import { SceneContext } from "@/utils/module-scene/sceneContext";

import type { SceneStageProps } from "./SceneStage.types";

// The layout of every scene: the module on the grey stage, the sentence that
// says what happened, what is pressed, and the words of the quiz's author.
// One under the other on a phone, where the stage reaches the edges of the
// dialog and the sentence is its caption, seen without scrolling. From the
// tablet up the rest is beside the stage: the sentence under what is pressed
// and the author's words at the bottom edge of the stage. The sentence keeps
// the room of two lines, so nothing under it moves.
export const SceneStage = ({ toy, controls, line }: SceneStageProps) => {
  const scene = useContext(SceneContext);

  return (
    <div className="flex flex-col gap-3 [@media(height<44rem)]:max-md:gap-2 md:grid md:grid-cols-[minmax(0,1fr)_20rem] md:gap-6">
      <div
        data-testid="scene-stage"
        data-surface="stage"
        className="-mx-[23px] flex min-w-0 flex-col bg-gi-light-gray px-4 py-3 [@media(height<44rem)]:max-md:py-2 md:mx-0 md:rounded-2xl md:py-4"
      >
        {toy}
      </div>
      <div className="flex min-w-0 flex-col gap-3 [@media(height<44rem)]:max-md:gap-2 md:gap-4">
        <p
          role="status"
          className="flex min-h-10 items-center text-sm leading-5 font-bold text-gi-primary md:order-1"
        >
          {line}
        </p>
        {controls}
        <div className="empty:hidden md:order-2 md:mt-auto">
          <AuthorNote text={scene?.note} />
        </div>
      </div>
    </div>
  );
};
