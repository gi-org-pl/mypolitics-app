import { useLingui } from "@lingui/react/macro";

import { FriendRow } from "./FriendRow/FriendRow";
import type { SummaryFriendsProps } from "./SummaryFriends.types";

// The friends of a group by name, each with the controls that rename them
// and take them out of the comparison.
export const SummaryFriends = ({
  friends,
  onRename,
  onRemove,
}: SummaryFriendsProps) => {
  const { t } = useLingui();

  return (
    <ul
      aria-label={t`Znajomi w porównaniu`}
      className="flex flex-wrap gap-x-4 gap-y-2"
    >
      {friends.map((friend) => (
        <FriendRow
          key={friend.id}
          friend={friend}
          onRename={(name) => onRename(friend.id, name)}
          onRemove={() => onRemove(friend.id)}
        />
      ))}
    </ul>
  );
};
