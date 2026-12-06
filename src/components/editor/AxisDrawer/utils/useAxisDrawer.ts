import { useLingui } from "@lingui/react/macro";
import { useId, useMemo, useRef } from "react";
import { useDialogFocus } from "@/utils/dom/useDialogFocus";
import { useEditorAxes } from "@/utils/editor/axes/useEditorAxes";
import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { toOrientationMap } from "@/utils/editor/toOrientationMap";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";

// What the drawer shows and edits: the quiz's orientations for the pickers,
// the module's axes as their rows show them (an axis the draft no longer
// has is left out), the operations of the basics tab, and the drawer's name
// and focus - kept inside while it is open, given back when it closes.
export const useAxisDrawer = (
  axisIds: readonly string[],
  onClose: () => void,
) => {
  const { i18n } = useLingui();
  const { draft } = useEditorDraft();
  const dialogRef = useRef<HTMLElement>(null);
  const headingId = useId();
  const groups = useMemo(() => toOrientationGroups(draft, i18n), [draft, i18n]);
  const orientations = useMemo(() => toOrientationMap(groups), [groups]);
  const editing = useEditorAxes(orientations);

  return {
    dialogRef,
    headingId,
    groups,
    editing,
    axes: axisIds.flatMap((id) =>
      editing.axes.filter((axis) => axis.id === id),
    ),
    onKeyDown: useDialogFocus(dialogRef, onClose),
  };
};
