import { Trans } from "@lingui/react/macro";

import sendIcon from "@/assets/icons/send.svg";
import { AccountAvatar } from "@/components/account/AccountAvatar/AccountAvatar";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { MAX_FACE_COUNT } from "./AdminQuizPeople.constants";
import type { AdminQuizPeopleProps } from "./AdminQuizPeople.types";

// Whose the quiz is: the first name, and how many more there are, with the
// faces of all of them on a wide screen. The account that sent the quiz is
// marked as the sender where no head of a column says so.
export const AdminQuizPeople = ({ names, isSender }: AdminQuizPeopleProps) => {
  const [first, ...others] = names;

  return (
    <span
      title={names.join(", ")}
      className="flex min-w-0 items-center gap-1.5 xl:col-start-[sender] xl:row-start-1"
    >
      {others.length > 0 && (
        <span aria-hidden="true" className="hidden shrink-0 -space-x-1 xl:flex">
          {names.slice(0, MAX_FACE_COUNT).map((name) => (
            <AccountAvatar
              key={name}
              displayName={name}
              size="small"
              className="size-6! overflow-hidden! rounded-full! bg-white! p-0! text-[10px]! ring-1 ring-gi-primary/25"
            />
          ))}
        </span>
      )}
      {isSender && (
        <>
          <span
            aria-hidden="true"
            className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain xl:hidden forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(sendIcon)}
          />
          <span className="sr-only">
            <Trans>Wysłane przez</Trans>
          </span>
        </>
      )}
      <span className="truncate">{first}</span>
      {others.length > 0 && (
        <>
          <span aria-hidden="true" className="shrink-0">
            +{others.length}
          </span>
          <span className="sr-only">{others.join(", ")}</span>
        </>
      )}
    </span>
  );
};
