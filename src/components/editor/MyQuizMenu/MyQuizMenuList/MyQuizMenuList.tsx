import { useEffect } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { POP_IN_CLASS_NAME, SLIDE_UP_CLASS_NAME } from "@/constants/motion";
import type { MyQuizMenuListProps } from "./MyQuizMenuList.types";
import { MyQuizMenuOption } from "./MyQuizMenuOption/MyQuizMenuOption";
import { MyQuizMenuSheetHead } from "./MyQuizMenuSheetHead/MyQuizMenuSheetHead";

// The items of a quiz's "more" menu. On a card it hangs under the button,
// aligned to its right edge, over the cards below; on a phone it is a sheet
// from the bottom over the dimmed page, headed by the quiz's title, that a
// press on the page closes. The first item takes the focus when it opens.
export const MyQuizMenuList = ({
  menuId,
  menuRef,
  title,
  items,
  layout,
  onClose,
}: MyQuizMenuListProps) => {
  useEffect(() => {
    menuRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
  }, [menuRef]);

  const isSheet = layout === "row";
  const list = (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={title}
      className={
        isSheet
          ? `fixed inset-x-0 bottom-0 z-50 flex flex-col gap-3 rounded-t-3xl bg-white px-4 pt-2 pb-6 shadow-[0_-8px_32px_-8px_rgb(0_30_36/0.35)] ${SLIDE_UP_CLASS_NAME}`
          : `absolute top-full right-0 z-20 mt-2 flex w-65 origin-top-right flex-col rounded-2xl border border-gi-light-gray-dark bg-white p-2 shadow-[0_12px_32px_-8px_rgb(0_30_36/0.35)] ${POP_IN_CLASS_NAME}`
      }
    >
      {isSheet && <MyQuizMenuSheetHead title={title} />}
      {items.map((item) => (
        <MyQuizMenuOption key={item.key} item={item} onClose={onClose} />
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
