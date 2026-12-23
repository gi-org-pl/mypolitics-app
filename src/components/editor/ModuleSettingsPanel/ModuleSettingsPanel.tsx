import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useCallback, useId, useRef } from "react";

import closeIcon from "@/assets/icons/close.svg";
import trashIcon from "@/assets/icons/trash.svg";
import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { SLIDE_UP_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";
import type { ResultModuleType } from "@/types/results";
import { focusElement } from "@/utils/dom/focusElement";
import { useDialogFocus } from "@/utils/dom/useDialogFocus";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useDeleteConfirmation } from "@/utils/editor/useDeleteConfirmation";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { ModuleField } from "./ModuleField/ModuleField";
import { MODULE_SETTINGS_FIELDS } from "./ModuleSettingsPanel.constants";
import type { ModuleSettingsPanelProps } from "./ModuleSettingsPanel.types";
import { getModuleSettingsName } from "./utils/getModuleSettingsName";

// The settings of one result module, built from the results configuration: a
// heading that names the module type, with a cross, then the fields its type
// has, in the order of the frames, and the delete button, which asks first with
// the shared slider. On a computer a white panel beside the canvas; on a phone
// a sheet from the bottom over the dimmed editor: a dialog, which keeps the
// focus inside. It takes the focus when it opens; the cross and Escape close
// it, and on a phone a press on the dimmed editor. A value the key table
// refuses is said in its field and not written.
export const ModuleSettingsPanel = ({
  onDelete,
  onClose,
  ...fieldProps
}: ModuleSettingsPanelProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const deletion = useDeleteConfirmation(onDelete);
  const { module, lang } = fieldProps;
  const type = module.type as ResultModuleType;
  const typeName = getModuleTypeName(type, i18n);
  const name = getModuleSettingsName(module, lang, i18n);
  const panelRef = useRef<HTMLElement>(null);
  const closeOnEscape = () => {
    if (deletion.pending === null) onClose();
  };
  const handleSheetKeyDown = useDialogFocus(panelRef, closeOnEscape, isPhone);
  const setPanel = useCallback(
    (element: HTMLElement | null) => {
      panelRef.current = element;
      if (!isPhone) focusElement(element);
    },
    [isPhone],
  );

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className="fixed inset-0 z-40 bg-gi-dark-primary/40 md:hidden"
      />
      <section
        ref={setPanel}
        role={isPhone ? "dialog" : undefined}
        aria-modal={isPhone || undefined}
        tabIndex={-1}
        aria-labelledby={headingId}
        onKeyDown={(event) => {
          if (isPhone) handleSheetKeyDown(event);
          else if (event.key === "Escape") closeOnEscape();
        }}
        className={`fixed inset-x-0 bottom-0 z-50 flex max-h-[90dvh] w-full flex-col gap-4 overflow-y-auto rounded-t-3xl border-t border-gi-dark-ash bg-white px-4 pt-3 pb-6 outline-none ${SLIDE_UP_CLASS_NAME} md:static md:z-auto md:max-h-none md:overflow-visible md:rounded-2xl md:border-0 md:p-4 md:starting:translate-y-0`}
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
            <Trans>Ustawienia: {typeName}</Trans>
          </h2>
          <button
            type="button"
            aria-label={t`Zamknij ustawienia modułu`}
            onClick={onClose}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
          >
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(closeIcon)}
            />
          </button>
        </header>
        {(Object.hasOwn(MODULE_SETTINGS_FIELDS, type)
          ? MODULE_SETTINGS_FIELDS[type]
          : []
        ).map((field) => (
          <ModuleField
            key={field}
            field={field}
            isPhone={isPhone}
            {...fieldProps}
          />
        ))}
        <div className="flex flex-col border-t border-gi-ash pt-4">
          <Button
            type="outlined"
            variant="danger"
            onClick={() => deletion.ask(module.id)}
            className={`h-10 self-start px-4 text-base leading-5 font-bold ${FOCUS_CLASS_NAME}`}
            LeftIcon={
              <span
                aria-hidden
                className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
                style={getIconMaskStyle(trashIcon)}
              />
            }
          >
            {t`Usuń moduł`}
          </Button>
        </div>
      </section>
      <SlideConfirmModal
        isOpen={deletion.pending !== null}
        title={t`Usunąć moduł „${name}”?`}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </>
  );
};
