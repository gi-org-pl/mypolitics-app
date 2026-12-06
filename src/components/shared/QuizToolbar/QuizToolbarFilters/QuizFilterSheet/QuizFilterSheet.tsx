import { useLingui } from "@lingui/react/macro";
import { useId, useRef } from "react";
import { createPortal } from "react-dom";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { useDialogFocus } from "@/utils/dom/useDialogFocus";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizFilterSheetProps } from "./QuizFilterSheet.types";

// The filters on a phone: a sheet from the bottom edge over the dimmed page,
// named "Filtry", with a cross. It is not Athena's Modal, which cannot sit
// at the bottom edge; the focus works as in the glossary drawer - kept
// inside while open, and given back to "Filtry" when the cross, Escape or a
// press on the dimmed page closes it.
export const QuizFilterSheet = ({
  id,
  onClose,
  children,
}: QuizFilterSheetProps) => {
  const { t } = useLingui();
  const sheetRef = useRef<HTMLElement>(null);
  const headingId = useId();
  const onKeyDown = useDialogFocus(sheetRef, onClose);

  // It only ever opens on a press in the browser, so the body is there.
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end bg-gi-dark-primary/40"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={sheetRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className="flex max-h-[90dvh] w-full flex-col gap-4 overflow-y-auto rounded-t-3xl bg-white px-4 pt-2 pb-4 outline-none"
      >
        <span
          aria-hidden="true"
          className="mx-auto h-1 w-10 shrink-0 rounded-full bg-gi-light-gray-dark"
        />
        <header className="flex items-center gap-2">
          <h2
            id={headingId}
            className="flex-1 font-(family-name:--font-family-poppins) text-xl leading-6.5 font-bold text-gi-primary"
          >
            {t`Filtry`}
          </h2>
          <button
            type="button"
            aria-label={t`Zamknij`}
            onClick={onClose}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
          >
            <span
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
              style={getIconMaskStyle(closeIcon)}
            />
          </button>
        </header>
        {children}
      </section>
    </div>,
    document.body,
  );
};
