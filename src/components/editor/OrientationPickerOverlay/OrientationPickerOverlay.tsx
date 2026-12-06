import { useLingui } from "@lingui/react/macro";
import { type KeyboardEvent, useCallback } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { OrientationPicker } from "@/components/shared/OrientationPicker/OrientationPicker";
import { focusElement } from "@/utils/dom/focusElement";
import type { OrientationPickerOverlayProps } from "./OrientationPickerOverlay.types";
import { omitOrientations } from "./utils/omitOrientations";

// The orientation picker of one place - an axis end, an answer. On a
// computer a popover under the place, kept to one of its edges; on a phone
// a sheet from the bottom over the dimmed editor, where a single pick can
// also be removed. It takes the focus and closes with its cross or Escape.
// The excluded orientations - those at the other end of an axis - are not
// offered.
export const OrientationPickerOverlay = ({
  pickerRef,
  align,
  targetName,
  groups,
  excludedIds,
  selectedIds,
  isSingle,
  isPhone,
  onDone,
  onClose,
}: OrientationPickerOverlayProps) => {
  const { t } = useLingui();
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
    }
  };
  const picker = (
    <OrientationPicker
      heading={isSingle ? t`Wybierz dla` : t`Dodaj do`}
      targetName={targetName}
      groups={omitOrientations(groups, excludedIds)}
      mode={isSingle ? "single" : "multi"}
      selectedIds={selectedIds}
      variant={isPhone ? "sheet" : "popover"}
      onDone={onDone}
      onClose={onClose}
      onClear={isPhone && isSingle ? () => onDone([]) : undefined}
    />
  );
  const setPicker = useCallback(
    (element: HTMLDivElement | null) => {
      pickerRef.current = element;
      focusElement(element);
    },
    [pickerRef],
  );

  if (!isPhone) {
    return (
      <div
        ref={setPicker}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={`absolute top-full z-30 mt-2 w-90 max-w-[calc(100vw-2rem)] outline-none ${align === "end" ? "end-0" : "start-0"}`}
      >
        {picker}
      </div>
    );
  }

  return (
    <DialogPortal>
      <div
        aria-hidden
        data-testid="orientation-picker-backdrop"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-gi-dark-primary/40"
      />
      <div
        ref={setPicker}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="fixed inset-x-0 bottom-0 z-50 max-h-[90dvh] overflow-y-auto outline-none"
      >
        {picker}
      </div>
    </DialogPortal>
  );
};
