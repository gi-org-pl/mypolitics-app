import type { Ref } from "react";

import type { FriendEntry as FriendEntryState } from "../ResultsComparison.types";

export interface FriendEntryProps {
  resultId: string; // the identifier of the taker's own result, to hand to the friend
  entry: FriendEntryState;
  onFriendIdChange: (text: string) => void;
  onClose: () => void;
  ref?: Ref<HTMLElement>; // the entry, to put the focus in when it opens
}
