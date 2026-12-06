import { useLingui } from "@lingui/react/macro";

import { OrientationPool } from "@/components/editor/OrientationPool/OrientationPool";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";

import type { EditorOrientationPoolProps } from "./EditorOrientationPool.types";

// The quiz's orientations beside the axes of Podstawy and the questions of
// Pytania: on a computer a side panel that stays in view while the list
// scrolls, its pills dragged onto axis ends and answers; on a phone (in
// Podstawy) a section of the tab with only its first kind open, where an
// axis end is tapped instead. "Do
// uzupełnienia" points here when the quiz has no orientation, or too many.
// "+ Nowa" opens the orientation form, which comes with the form itself
// (#356); until then it adds nothing.
export const EditorOrientationPool = ({
  groups,
  isPhone,
}: EditorOrientationPoolProps) => {
  const { t } = useLingui();

  return (
    <div
      {...{ [EDITOR_ENTITY_ATTRIBUTE]: "limit.orientations" }}
      className="md:sticky md:top-4 md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto md:rounded-2xl"
    >
      <div {...{ [EDITOR_ENTITY_ATTRIBUTE]: "orientations.none" }}>
        <OrientationPool
          key={isPhone ? "phone" : "computer"}
          groups={groups}
          defaultCollapsedIds={
            isPhone ? groups.slice(1).map(({ id }) => id) : undefined
          }
          title={
            <GlossaryTerm entryId="orientation">{t`Orientacje`}</GlossaryTerm>
          }
          isDraggable={!isPhone}
          onCreate={() => undefined}
        />
      </div>
    </div>
  );
};
