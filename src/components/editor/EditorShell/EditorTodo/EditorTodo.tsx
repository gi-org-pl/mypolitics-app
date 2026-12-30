import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { EditorCount } from "@/components/editor/EditorCount/EditorCount";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { EditorTodoProps } from "./EditorTodo.types";
import { EditorTodoList } from "./EditorTodoList/EditorTodoList";
import { useTodoPopover } from "./utils/useTodoPopover";

// "Do uzupełnienia n": a pill among the header's actions on a computer, a
// link at the end of the status line on a phone. It opens the list of what
// is left; an item closes the list and goes to its place. With nothing left
// it is not shown.
export const EditorTodo = ({
  issues,
  draft,
  className = "",
  onSelect,
}: EditorTodoProps) => {
  const { t } = useLingui();
  const listId = useId();
  const popover = useTodoPopover();

  if (issues.length === 0) return null;

  return (
    <div
      ref={popover.rootRef}
      onKeyDown={popover.onKeyDown}
      className={`relative ${className}`}
    >
      <button
        ref={popover.buttonRef}
        type="button"
        aria-expanded={popover.isOpen}
        aria-controls={popover.isOpen ? listId : undefined}
        onClick={popover.toggle}
        className={`flex items-center gap-1.5 rounded-full text-sm leading-4.5 font-bold text-gi-primary underline-offset-2 max-md:hover:underline md:h-10 md:gap-2 md:border md:border-gi-dark-ash md:px-3.5 md:text-base md:leading-4.75 md:hover:bg-gi-ash ${popover.isOpen ? "md:bg-gi-ash" : "md:bg-white"} ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Do uzupełnienia</Trans>{" "}
        <EditorCount
          count={issues.length}
          description={t`${issues.length} do uzupełnienia`}
        />
        <span
          aria-hidden
          className={`${ICON_MASK_CLASS_NAME} h-1.5 w-2.5 -rotate-90 mask-contain ${popover.isOpen ? "md:rotate-180" : "md:rotate-0"}`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      {popover.isOpen && (
        <EditorTodoList
          id={listId}
          issues={issues}
          draft={draft}
          onClose={() => popover.close()}
          onSelect={(issue) => {
            popover.close(false);
            onSelect(issue);
          }}
        />
      )}
    </div>
  );
};
