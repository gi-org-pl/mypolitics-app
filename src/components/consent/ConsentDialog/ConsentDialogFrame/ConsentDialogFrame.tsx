import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import giLogo from "@/assets/icons/gi-primary-on-dark.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { useDialogFocus } from "@/utils/dom/useDialogFocus";
import { doNothing } from "@/utils/function/doNothing";

import type { ConsentDialogFrameProps } from "./ConsentDialogFrame.types";

// The frame of the cookie dialog of the legacy app: a dimmed page, a card
// centred on it with a black head that carries the long logo of the
// foundation (the refreshed one of the brand book) and, when the dialog may
// be closed, a close button; the content below on the light ash of the app.
// It is a modal dialog for the keyboard too (`useDialogFocus`): the focus
// moves into it, stays in it, and goes back where it was when it closes;
// Escape closes it only when it may be closed.
export const ConsentDialogFrame = ({
  titleId,
  onClose,
  children,
}: ConsentDialogFrameProps) => {
  const { t } = useLingui();
  const dialog = useRef<HTMLDivElement>(null);
  const onKeyDown = useDialogFocus(dialog, onClose ?? doNothing);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gi-dark-primary/25 print:hidden">
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="flex max-h-[80vh] w-full max-w-[90vw] min-w-[80vw] flex-col outline-none md:max-w-[min(50rem,90vw)] md:min-w-120"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center justify-between rounded-t-3xl bg-black p-4 sm:p-5 md:p-6">
          <img
            src={giLogo}
            alt={t`Generacja Innowacja`}
            className="h-6 w-auto"
          />
          {onClose && (
            <button
              type="button"
              aria-label={t`Zamknij`}
              className={`flex cursor-pointer items-center justify-center rounded-sm text-white ${FOCUS_CLASS_NAME}`}
              onClick={onClose}
            >
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                className="size-4 md:size-5 lg:size-6"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>
        <div className="flex min-h-0 flex-col gap-4 overflow-auto rounded-b-3xl bg-gi-ash p-4 text-left leading-[1.3] text-gi-dark-gray sm:gap-5 sm:p-5 md:gap-6 md:p-6">
          {children}
        </div>
      </div>
    </div>
  );
};
