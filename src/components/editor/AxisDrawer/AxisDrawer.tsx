import { useLingui } from "@lingui/react/macro";
import { createPortal } from "react-dom";

import closeIcon from "@/assets/icons/close.svg";
import { AxisRow } from "@/components/editor/AxisRow/AxisRow";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AxisDrawerProps } from "./AxisDrawer.types";
import { useAxisDrawer } from "./utils/useAxisDrawer";

// The axes a result module shows, to be fixed without leaving the results
// tab: a drawer at the right edge over the dimmed editor on a computer, the
// whole screen on a phone. Each axis is the row of the basics tab, with its
// picker, and every change is the axis's own - it shows in the basics tab
// and in every module that shows the axis. An axis deleted here leaves the
// drawer. It is built as the glossary drawer: the cross, Escape and a press
// on the dimmed editor close it, and the focus goes back to what opened it.
export const AxisDrawer = ({ axisIds, onClose }: AxisDrawerProps) => {
  const { t } = useLingui();
  const drawer = useAxisDrawer(axisIds, onClose);
  const { editing } = drawer;

  // It only ever opens on a press in the browser, so the body is there.
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex justify-end md:bg-gi-dark-primary/40"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={drawer.dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={drawer.headingId}
        tabIndex={-1}
        onKeyDown={drawer.onKeyDown}
        className="flex h-dvh w-full flex-col gap-4 overflow-y-auto bg-white p-4 outline-none md:w-150 md:border-l md:border-gi-light-gray-dark md:p-6"
      >
        <header className="flex items-center gap-2">
          <h2
            id={drawer.headingId}
            className="flex-1 text-xl leading-6.5 font-bold text-gi-primary"
          >
            {axisIds.length > 1 ? t`Osie modułu` : t`Oś modułu`}
          </h2>
          <button
            type="button"
            aria-label={t`Zamknij`}
            onClick={onClose}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
          >
            <span
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
              style={getIconMaskStyle(closeIcon)}
            />
          </button>
        </header>
        {drawer.axes.length > 0 ? (
          <div className="flex flex-col gap-3">
            {drawer.axes.map((axis) => (
              <AxisRow
                key={axis.id}
                axis={axis}
                categories={editing.categories}
                orientationGroups={drawer.groups}
                usedBy={editing.getUsers(axis.id)}
                onRename={(name) => editing.rename(axis.id, name)}
                onCategoryChange={(value) =>
                  editing.changeCategory(axis.id, value)
                }
                onKindChange={(kind, keep) =>
                  editing.changeKind(axis.id, kind, keep)
                }
                onSideChange={(side, ids) =>
                  editing.changeSide(axis.id, side, ids)
                }
                onDelete={() => editing.remove(axis.id)}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm leading-5 text-gi-dark-gray">
            {t`Ten moduł nie pokazuje jeszcze żadnej osi.`}
          </p>
        )}
      </section>
    </div>,
    document.body,
  );
};
