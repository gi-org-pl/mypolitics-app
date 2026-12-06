import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";

import { TRAVEL_CLASS_NAME } from "../HomeEditorIllustration.constants";
import type { EditorIllustrationDraggedPillProps } from "./EditorIllustrationDraggedPill.types";

// The pill in the air, as the editor draws the one under the pointer: it
// rises over its place in the pool and moves to the first answer. It stands
// above the card and takes no pointer.
export const EditorIllustrationDraggedPill = ({
  orientation,
  travel,
  isTravelled,
}: EditorIllustrationDraggedPillProps) => (
  <div
    data-testid="editor-illustration-dragged-pill"
    className={`pointer-events-none absolute ${TRAVEL_CLASS_NAME}`}
    style={{
      left: travel.left,
      top: travel.top,
      transform: isTravelled
        ? `translate(${travel.x}px, ${travel.y}px)`
        : undefined,
    }}
  >
    <OrientationPill orientation={orientation} variant="dragged" />
  </div>
);
