import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";
import { endComparison } from "./endComparison";

// The state from which another comparison can be started at once: a running
// comparison is ended, and a read that is under way - of a friend's result,
// or of the friends kept in this browser - is given up (the read is cancelled
// when its state is left), keeping the mode and the field as they were. A
// comparison asked for from outside the tab ends a kept one just as it ends a
// running one. Any other state is open already.
export const toOpenChoice = (state: ComparisonState): ComparisonState =>
  state.status === ComparisonStatus.Fetching ||
  state.status === ComparisonStatus.Restoring
    ? {
        status: ComparisonStatus.Choosing,
        mode: state.mode,
        friendId: state.friendId,
      }
    : endComparison(state);
