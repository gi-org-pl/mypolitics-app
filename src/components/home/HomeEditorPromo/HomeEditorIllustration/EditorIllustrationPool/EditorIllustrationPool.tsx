import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";

import type { EditorIllustrationPoolProps } from "./EditorIllustrationPool.types";

// The pool of the illustration: the two orientations one under the other, as
// the editor's pool pills. While the first one is in the air, its trace
// stays in its place.
export const EditorIllustrationPool = ({
  orientations,
  isFirstLifted,
  firstRef,
}: EditorIllustrationPoolProps) => (
  <div className="flex shrink-0 flex-col items-start gap-2">
    <div ref={firstRef} className="max-w-full">
      <OrientationPill
        orientation={orientations.first}
        variant={isFirstLifted ? "trace" : "pool"}
      />
    </div>
    <OrientationPill orientation={orientations.second} variant="pool" />
  </div>
);
