import { useLingui } from "@lingui/react/macro";

import checkIcon from "@/assets/icons/check.svg";
import pencilIcon from "@/assets/icons/pencil.svg";
import { FRIEND_NAME_MAX_LENGTH } from "@/constants/comparison";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { NAME_CONTROL_CLASS_NAME } from "./FriendName.constants";
import type { FriendNameProps } from "./FriendName.types";
import { useNameEditing } from "./utils/useNameEditing";

// A friend's name with the control that renames them, centred beside it. The
// name turns into a field with a confirm control: Enter confirms, Escape
// keeps the name, and an empty name gives the default one back. The name is
// kept in this browser only.
export const FriendName = ({ name, onRename }: FriendNameProps) => {
  const { t } = useLingui();
  const {
    isEditing,
    draft,
    setDraft,
    start,
    confirm,
    cancelOnEscape,
    fieldRef,
    controlRef,
  } = useNameEditing(name, onRename);

  return isEditing ? (
    <form className="flex min-w-0 items-center gap-1" onSubmit={confirm}>
      <input
        ref={fieldRef}
        type="text"
        aria-label={t`Nazwa: ${name}`}
        maxLength={FRIEND_NAME_MAX_LENGTH}
        value={draft}
        className={`h-7 min-w-0 flex-1 rounded-full border border-gi-primary bg-white px-3 text-base leading-5 font-bold text-gi-primary ${FOCUS_CLASS_NAME}`}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={cancelOnEscape}
      />
      <button
        type="submit"
        aria-label={t`Zapisz nazwę`}
        className={`${NAME_CONTROL_CLASS_NAME} bg-gi-primary text-white hover:bg-gi-primary-hover ${FOCUS_CLASS_NAME}`}
      >
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
          style={getIconMaskStyle(checkIcon)}
        />
      </button>
    </form>
  ) : (
    <span className="flex min-w-0 items-center gap-1">
      <span className="min-w-0 wrap-break-word text-gi-primary">{name}</span>
      <button
        ref={controlRef}
        type="button"
        aria-label={t`Zmień nazwę: ${name}`}
        className={`${NAME_CONTROL_CLASS_NAME} bg-gi-dark-ash text-gi-primary hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
        onClick={start}
      >
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
          style={getIconMaskStyle(pencilIcon)}
        />
      </button>
    </span>
  );
};
