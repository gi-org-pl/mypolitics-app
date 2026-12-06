import { useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import infoIcon from "@/assets/icons/info.svg";
import warningIcon from "@/assets/icons/warning.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { EditorTodoItemProps } from "./EditorTodoItem.types";

// One thing left to do: what it is about and what is missing. Pressing it
// goes to the place. A soft limit has an info sign instead of the warning:
// it does not stop sending.
export const EditorTodoItem = ({
  title,
  message,
  isBlocking,
  onSelect,
}: EditorTodoItemProps) => {
  const { t } = useLingui();

  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        className={`flex w-full items-center gap-2.5 rounded-2xl border border-gi-dark-ash bg-white px-3.5 py-3 text-left hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
      >
        <span
          role="img"
          aria-label={isBlocking ? t`Brakuje` : t`Uwaga`}
          className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain ${isBlocking ? "text-gi-red" : "text-gi-primary/60"}`}
          style={getIconMaskStyle(isBlocking ? warningIcon : infoIcon)}
        />{" "}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-base leading-4.75 font-bold wrap-break-word text-gi-primary">
            {title}
          </span>{" "}
          <span className="text-sm leading-4.5 wrap-break-word text-gi-primary/70">
            {message}
          </span>
        </span>
        <span
          aria-hidden
          className={`${ICON_MASK_CLASS_NAME} h-1.5 w-2.5 -rotate-90 mask-contain text-gi-primary`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
    </li>
  );
};
