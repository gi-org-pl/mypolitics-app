import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { EditorOrientationForm } from "@/components/editor/EditorOrientationForm/EditorOrientationForm";
import { OrientationPool } from "@/components/editor/OrientationPool/OrientationPool";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { useOrientationFormState } from "@/utils/editor/useOrientationFormState";

import type { EditorOrientationPoolProps } from "./EditorOrientationPool.types";

// The quiz's orientations beside the axes of Podstawy and the questions of
// Pytania: on a computer a side panel that stays in view while the list
// scrolls, its pills dragged onto axis ends and answers; on a phone (in
// Podstawy) a section of the tab with only its first kind open, where an
// axis end is tapped instead. "Do
// uzupełnienia" points here when the quiz has no orientation, or too many.
// "+ Nowa" opens the orientation form for a new orientation, a pill for its
// orientation. An orientation deleted in its form leaves the focus to the
// pool, since its pill is gone. Of a quiz that is
// only read, the orientations are searched and read, not dragged or opened.
export const EditorOrientationPool = ({
  groups,
  isPhone,
  isReadOnly = false,
}: EditorOrientationPoolProps) => {
  const { t } = useLingui();
  const form = useOrientationFormState();
  const poolRef = useRef<HTMLDivElement>(null);
  const removal = useRemovalFocus(
    groups.flatMap(({ orientations }) => orientations.map(({ id }) => id)),
    () => poolRef.current?.querySelector("section"),
  );

  return (
    <div
      {...{ [EDITOR_ENTITY_ATTRIBUTE]: "limit.orientations" }}
      className="md:sticky md:top-4 md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto md:rounded-2xl"
    >
      <div
        ref={poolRef}
        {...{ [EDITOR_ENTITY_ATTRIBUTE]: "orientations.none" }}
      >
        <OrientationPool
          key={isPhone ? "phone" : "computer"}
          groups={groups}
          defaultCollapsedIds={
            isPhone ? groups.slice(1).map(({ id }) => id) : undefined
          }
          title={
            <GlossaryTerm entryId="orientation">{t`Orientacje`}</GlossaryTerm>
          }
          isDraggable={!isPhone && !isReadOnly}
          onCreate={isReadOnly ? undefined : form.openNew}
          onOpen={isReadOnly ? undefined : form.open}
        />
      </div>
      {form.opened && (
        <EditorOrientationForm
          key={form.opened.key}
          orientationId={form.opened.orientationId}
          isPhone={isPhone}
          onDelete={removal.expect}
          onClose={form.close}
        />
      )}
    </div>
  );
};
