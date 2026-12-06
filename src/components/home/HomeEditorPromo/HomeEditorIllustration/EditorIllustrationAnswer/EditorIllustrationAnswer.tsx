import { OrientationSlot } from "@/components/shared/OrientationSlot/OrientationSlot";
import { doNothing } from "@/utils/function/doNothing";

import type { EditorIllustrationAnswerProps } from "./EditorIllustrationAnswer.types";

// One answer of the illustration, as the editor draws it: its text and the
// editor's own slot of orientations under it. Nothing in it can be pressed.
export const EditorIllustrationAnswer = ({
  label,
  orientations,
  isDropTarget,
  slotRef,
}: EditorIllustrationAnswerProps) => (
  <div className="flex min-w-0 flex-col gap-1">
    <span className="text-sm leading-5 font-bold text-gi-primary">{label}</span>
    <div ref={slotRef}>
      <OrientationSlot
        orientations={orientations}
        isDropTarget={isDropTarget}
        targetName={label}
        onAdd={doNothing}
        onRemove={doNothing}
      />
    </div>
  </div>
);
