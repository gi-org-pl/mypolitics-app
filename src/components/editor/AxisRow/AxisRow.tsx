import { useLingui } from "@lingui/react/macro";
import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useDeleteConfirmation } from "@/utils/editor/useDeleteConfirmation";
import { AxisTrack } from "../AxisTrack/AxisTrack";
import { AxisDeleteDescription } from "./AxisDeleteDescription/AxisDeleteDescription";
import type { AxisRowProps } from "./AxisRow.types";
import { AxisRowHead } from "./AxisRowHead/AxisRowHead";
import { KeepOrientationModal } from "./KeepOrientationModal/KeepOrientationModal";
import { useAxisKindChange } from "./utils/useAxisKindChange";

// One axis of Podstawy, drawn as a real axis: its head - the grip, the title
// typed in place, the category, the type and the delete - over a track whose
// two ends hold its orientations. A compass axis stacks more of them under
// each end. On a phone the head takes two lines and the ends are round
// avatars that open the picker as a sheet. Switching a compass axis to a
// regular one asks which orientation each crowded end keeps; deleting asks
// for the shared confirmation, which names the modules that show the axis.
export const AxisRow = ({
  axis,
  categories,
  orientationGroups,
  usedBy = [],
  controls,
  onRename,
  onCategoryChange,
  onKindChange,
  onSideChange,
  onDelete,
}: AxisRowProps) => {
  const { t } = useLingui();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const kindChange = useAxisKindChange(axis, onKindChange);
  const deletion = useDeleteConfirmation(onDelete);
  const name = axis.name || t`Nowa oś`;

  return (
    <div
      ref={controls?.setNodeRef}
      style={controls?.style}
      role="group"
      aria-label={t`Oś: ${name}`}
      {...{ [EDITOR_ENTITY_ATTRIBUTE]: axis.id }}
      className={`flex w-full flex-col gap-3 rounded-2xl border border-gi-dark-ash bg-white pt-3 pr-3 pb-3.5 pl-3 md:pr-4 md:pb-4 ${controls?.isDragging ? "opacity-40" : ""}`}
    >
      <AxisRowHead
        title={axis.name}
        kind={axis.kind}
        category={axis.category}
        categories={categories}
        handleProps={controls?.handleProps}
        onRename={onRename}
        onCategoryChange={onCategoryChange}
        onKindChange={kindChange.request}
        onDelete={() => deletion.ask(axis.id)}
      />
      <AxisTrack
        axis={axis}
        name={name}
        groups={orientationGroups}
        isPhone={isPhone}
        onSideChange={onSideChange}
      />
      <KeepOrientationModal
        key={kindChange.pendingKind ?? ""}
        isOpen={kindChange.pendingKind !== null}
        kind={axis.kind}
        ends={kindChange.crowdedEnds}
        onConfirm={kindChange.confirm}
        onCancel={kindChange.cancel}
      />
      <SlideConfirmModal
        isOpen={deletion.pending !== null}
        title={
          axis.name ? t`Usunąć oś „${axis.name}”?` : t`Usunąć oś bez nazwy?`
        }
        description={<AxisDeleteDescription usedBy={usedBy} />}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </div>
  );
};
// CI probe for #694: a one-component change; this branch is deleted after the measurement
