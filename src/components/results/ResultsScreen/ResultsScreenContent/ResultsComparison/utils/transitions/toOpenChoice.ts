import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";
import { endComparison } from "./endComparison";

// The state from which another comparison can be started at once: a running
// comparison is ended, and the read of a friend's result that is under way
// is given up (the read is cancelled when its state is left), keeping the
// mode and the field as they were. Any other state is open already.
export const toOpenChoice = (state: ComparisonState): ComparisonState =>
  state.status === ComparisonStatus.Fetching
    ? {
        status: ComparisonStatus.Choosing,
        mode: state.mode,
        friendId: state.friendId,
      }
    : endComparison(state);
