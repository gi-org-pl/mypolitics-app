import { useEffect } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { POP_IN_CLASS_NAME, SLIDE_UP_CLASS_NAME } from "@/constants/motion";

import type { ActionMenuListProps } from "./ActionMenuList.types";
import { ActionMenuOption } from "./ActionMenuOption/ActionMenuOption";
import { ActionMenuSheetHead } from "./ActionMenuSheetHead/ActionMenuSheetHead";

// The items of a menu. A popover hangs under the button, aligned to one of
// its edges, over what is below; a sheet stands at the bottom over the
// dimmed page, headed by the title, and a press on the page closes it. A
// long list scrolls. The current item, or else the first one, takes the focus
// when it opens.
export const ActionMenuList = ({
  menuId,
  menuRef,
  title,
  items,
  layout,
  isFromStart = false,
  onClose,
}: ActionMenuListProps) => {
  useEffect(() => {
    const menu = menuRef.current;

    (
      menu?.querySelector<HTMLElement>("[aria-current]") ??
      menu?.querySelector<HTMLElement>("[role=menuitem]")
    )?.focus();
  }, [menuRef]);

  const isSheet = layout === "sheet";
  const list = (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={title}
      className={
        isSheet
          ? `fixed inset-x-0 bottom-0 z-50 flex max-h-[80dvh] flex-col gap-3 overflow-y-auto rounded-t-3xl bg-white px-4 pt-2 pb-6 shadow-[0_-8px_32px_-8px_rgb(0_30_36/0.35)] ${SLIDE_UP_CLASS_NAME}`
          : `absolute top-full z-20 mt-2 flex max-h-86 w-max max-w-80 min-w-65 flex-col overflow-y-auto rounded-2xl border border-gi-light-gray-dark bg-white p-2 shadow-[0_12px_32px_-8px_rgb(0_30_36/0.35)] ${isFromStart ? "left-0 origin-top-left" : "right-0 origin-top-right"} ${POP_IN_CLASS_NAME}`
      }
    >
      {isSheet && <ActionMenuSheetHead title={title} />}
      {items.map((item) => (
        <ActionMenuOption key={item.key} item={item} onClose={onClose} />
      ))}
    </div>
  );

  if (!isSheet) return list;

  return (
    <DialogPortal>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-gi-dark-primary/40"
      />
      {list}
    </DialogPortal>
  );
};
