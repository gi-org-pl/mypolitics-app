import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { FriendForm } from "../FriendForm/FriendForm";
import type { FriendEntryProps } from "./FriendEntry.types";
import { getEntryNotice } from "./utils/getEntryNotice";

// The entry of one more friend, opened from the place for one more person
// in the summary: the form that pairs the taker with a friend, as it is
// before a comparison starts, and the control that closes it. A result that
// can be used joins the comparison as soon as it is read.
export const FriendEntry = ({
  resultId,
  entry,
  onFriendIdChange,
  onClose,
  ref,
}: FriendEntryProps) => {
  const { t } = useLingui();

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label={t`Dodaj znajomego`}
      className="flex w-full min-w-0 flex-col items-end gap-2 outline-none"
    >
      <FriendForm
        resultId={resultId}
        friendId={entry.friendId}
        notice={getEntryNotice(entry)}
        onFriendIdChange={onFriendIdChange}
      />
      <Button
        type="ghost"
        variant="primary"
        size="small"
        className={`h-8 max-w-full shrink-0 rounded-full bg-gi-dark-ash px-4 text-base font-bold hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
        onClick={onClose}
      >
        {t`Anuluj`}
      </Button>
    </section>
  );
};
