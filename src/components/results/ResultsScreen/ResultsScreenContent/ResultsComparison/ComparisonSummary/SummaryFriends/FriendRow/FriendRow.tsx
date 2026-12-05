import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FriendName } from "@/components/results/FriendName/FriendName";
import { PersonAvatar } from "@/components/results/PersonAvatar/PersonAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { FriendRowProps } from "./FriendRow.types";

// One friend of a group: their icon, their name, which can be changed in
// place, and the control that takes them out of the comparison.
export const FriendRow = ({ friend, onRename, onRemove }: FriendRowProps) => {
  const { t } = useLingui();

  return (
    <li className="flex min-w-0 items-center gap-1.5 text-base leading-5 font-bold">
      <PersonAvatar person={friend} size="list" />
      <FriendName name={friend.name} onRename={onRename} />
      <button
        type="button"
        aria-label={t`Usuń z porównania: ${friend.name}`}
        className={`flex size-5.5 shrink-0 cursor-pointer items-center justify-center rounded-full text-gi-light-primary hover:bg-gi-ash-hover hover:text-gi-primary ${FOCUS_CLASS_NAME}`}
        onClick={onRemove}
      >
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain`}
          style={getIconMaskStyle(closeIcon)}
        />
      </button>
    </li>
  );
};
