import { useLingui } from "@lingui/react";
import { EditorIllustrationAnswer } from "./EditorIllustrationAnswer/EditorIllustrationAnswer";
import { EditorIllustrationDraggedPill } from "./EditorIllustrationDraggedPill/EditorIllustrationDraggedPill";
import { EditorIllustrationPool } from "./EditorIllustrationPool/EditorIllustrationPool";
import {
  FIRST_ANSWER,
  SECOND_ANSWER,
} from "./HomeEditorIllustration.constants";
import type { HomeEditorIllustrationProps } from "./HomeEditorIllustration.types";
import { useIllustrationLoop } from "./utils/useIllustrationLoop";
import { useIllustrationOrientations } from "./utils/useIllustrationOrientations";
import { usePillTravel } from "./utils/usePillTravel";

// What the editor does, shown with its own pieces: the pool of orientations
// beside the two answers of a question, and the first orientation dragged
// onto the first answer in a loop - picked up, carried over while the answer
// lights up, dropped, then a rest. It is a picture: hidden from assistive
// technology and out of the reach of the keyboard and the pointer. The pool
// stands beside the answers where there is room, above them on a phone.
export const HomeEditorIllustration = ({
  frame: fixedFrame,
}: HomeEditorIllustrationProps) => {
  const { i18n } = useLingui();
  const loop = useIllustrationLoop(fixedFrame);
  const orientations = useIllustrationOrientations();
  const pill = usePillTravel(loop.look.isLifted);

  return (
    <div
      ref={loop.ref}
      aria-hidden="true"
      inert
      data-testid="home-editor-illustration"
      data-frame={loop.frame}
      className="w-full select-none"
    >
      <div
        ref={pill.cardRef}
        className="relative flex flex-col gap-8 sm:flex-row"
      >
        <EditorIllustrationPool
          orientations={orientations}
          isFirstLifted={loop.look.isLifted}
          firstRef={pill.fromRef}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <EditorIllustrationAnswer
            label={i18n._(FIRST_ANSWER)}
            orientations={loop.look.isPlaced ? [orientations.first] : []}
            isDropTarget={loop.look.isDropTarget}
            slotRef={pill.toRef}
          />
          <EditorIllustrationAnswer
            label={i18n._(SECOND_ANSWER)}
            orientations={[]}
            isDropTarget={false}
          />
        </div>
        {loop.look.isLifted && pill.travel && (
          <EditorIllustrationDraggedPill
            orientation={orientations.first}
            travel={pill.travel}
            isTravelled={loop.look.isTravelled}
          />
        )}
      </div>
    </div>
  );
};
