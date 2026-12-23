import { Trans, useLingui } from "@lingui/react/macro";
import { useId, useRef } from "react";

import closeIcon from "@/assets/icons/close.svg";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { SLIDE_UP_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";
import { ADD_MODULE_LINES } from "@/constants/result-modules";
import { HEADER_MODULE_TYPE, RESULT_MODULE_TYPES } from "@/constants/results";
import { useDialogFocus } from "@/utils/dom/useDialogFocus";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { AddModuleTile } from "../AddModuleTile/AddModuleTile";
import type { AddModuleMenuProps } from "./AddModuleMenu.types";

// "Dodaj moduł": the eight result module types, each with a small picture of
// the module and one line of what it shows. On a computer it is the side
// panel of the results tab; on a phone a sheet from the bottom over the
// dimmed editor, opened from "Dodaj moduł" under the modules: a dialog, which
// keeps the focus inside and closes with the cross, Escape or a press on the
// dimmed editor.
// A quiz has at most one header: once it has one, the header stays in the
// list, dimmed and marked "Dodany", and cannot be added again.
export const AddModuleMenu = ({
  hasHeader,
  isSheetOpen = false,
  onAdd,
  onClose,
}: AddModuleMenuProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const handleKeyDown = useDialogFocus(sectionRef, onClose, isSheetOpen);

  return (
    <>
      {isSheetOpen && (
        <div
          aria-hidden
          onClick={onClose}
          className="fixed inset-0 z-40 bg-gi-dark-primary/40 md:hidden"
        />
      )}
      <section
        ref={sectionRef}
        role={isSheetOpen ? "dialog" : undefined}
        aria-modal={isSheetOpen || undefined}
        tabIndex={-1}
        aria-labelledby={headingId}
        onKeyDown={handleKeyDown}
        className={`${isSheetOpen ? `fixed inset-x-0 bottom-0 z-50 flex max-h-[90dvh] overflow-y-auto rounded-t-3xl border-t border-gi-dark-ash px-4 pt-3 pb-6 ${SLIDE_UP_CLASS_NAME}` : "hidden"} w-full flex-col gap-3 bg-white outline-none md:static md:z-auto md:flex md:max-h-none md:gap-4 md:overflow-visible md:rounded-2xl md:border-0 md:p-4`}
      >
        <span
          aria-hidden
          className="mx-auto h-1 w-10 shrink-0 rounded-xs bg-gi-dark-ash md:hidden"
        />
        <header className="flex min-h-8 items-center gap-2">
          <h2
            id={headingId}
            className="min-w-0 flex-1 text-base leading-4.75 font-bold text-gi-primary"
          >
            <Trans>
              Dodaj <GlossaryTerm entryId="result-module">moduł</GlossaryTerm>
            </Trans>
          </h2>
          <button
            type="button"
            aria-label={t`Zamknij dodawanie modułu`}
            onClick={onClose}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash md:hidden ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
          >
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(closeIcon)}
            />
          </button>
        </header>
        <ul className="grid grid-cols-2 gap-2">
          {RESULT_MODULE_TYPES.map((type) => (
            <AddModuleTile
              key={type}
              type={type}
              name={getModuleTypeName(type, i18n)}
              line={i18n._(ADD_MODULE_LINES[type])}
              isAdded={hasHeader && type === HEADER_MODULE_TYPE}
              onAdd={() => onAdd(type)}
            />
          ))}
        </ul>
      </section>
    </>
  );
};
