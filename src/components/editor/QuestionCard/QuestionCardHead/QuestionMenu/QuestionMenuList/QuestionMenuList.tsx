import { useEffect } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { POP_IN_CLASS_NAME, SLIDE_UP_CLASS_NAME } from "@/constants/motion";

import type { QuestionMenuListProps } from "./QuestionMenuList.types";
import { QuestionMenuOption } from "./QuestionMenuOption/QuestionMenuOption";
import { QuestionMenuSheetHead } from "./QuestionMenuSheetHead/QuestionMenuSheetHead";

// The items of a question's ⋯ menu. On a computer a 240 px menu under the
// button, aligned to its right edge, over the cards below; on a phone a
// sheet from the bottom over the dimmed page, headed by "Pytanie n" and a
// close button, that a press on the page closes. The first item takes the
// focus when it opens.
export const QuestionMenuList = ({
  menuId,
  menuRef,
  title,
  items,
  isSheet,
  onClose,
}: QuestionMenuListProps) => {
  useEffect(() => {
    menuRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
  }, [menuRef]);

  const list = (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={title}
      className={
        isSheet
          ? `fixed inset-x-0 bottom-0 z-50 flex flex-col gap-3 rounded-t-3xl border-t border-gi-dark-ash bg-white px-4 pt-3 pb-6 ${SLIDE_UP_CLASS_NAME}`
          : `absolute top-full right-0 z-20 mt-1.5 flex w-60 origin-top-right flex-col rounded-2xl border border-gi-dark-ash bg-white p-1.5 shadow-[0_12px_32px_-8px_rgb(0_30_36/0.35)] ${POP_IN_CLASS_NAME}`
      }
    >
      {isSheet && <QuestionMenuSheetHead title={title} onClose={onClose} />}
      {items.map((item) => (
        <QuestionMenuOption
          key={item.key}
          item={item}
          isSheet={isSheet}
          onClose={onClose}
        />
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
