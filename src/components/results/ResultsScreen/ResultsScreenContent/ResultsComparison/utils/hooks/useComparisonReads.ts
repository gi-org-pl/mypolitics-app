import { useEffect } from "react";

import { loadResult } from "@/utils/survey/result/loadResult";

import {
  type ComparisonReads,
  ComparisonStatus,
} from "../../ResultsComparison.types";
import { receiveAnotherFriend } from "../friend/receiveAnotherFriend";
import { receiveStoredFriends } from "../friend/receiveStoredFriends";
import { toStoredFriends } from "../friend/toStoredFriends";
import { receiveFriendResult } from "../transitions/receiveFriendResult";

// The reads of results a comparison waits for, each handed to the state when
// it ends: the first friend, one more friend through the entry, and every
// friend kept in this browser when the tab opens. Each is asked for once, and
// a read that is no longer waited for - the state moved on, the tab is
// closed - is cancelled.
export const useComparisonReads = ({
  state,
  setState,
  context,
  nameFriend,
}: ComparisonReads): void => {
  const requestedId =
    state.status === ComparisonStatus.Fetching ? state.requestedId : undefined;
  const entryId =
    state.status === ComparisonStatus.Comparing
      ? state.entry?.requestedId
      : undefined;
  const stored =
    state.status === ComparisonStatus.Restoring ? state.stored : undefined;

  useEffect(() => {
    if (requestedId === undefined) return;

    const controller = new AbortController();

    loadResult(requestedId, context.survey, { signal: controller.signal }).then(
      (load) => {
        if (!controller.signal.aborted) {
          setState((current) =>
            receiveFriendResult(
              current,
              requestedId,
              load,
              context,
              nameFriend,
            ),
          );
        }
      },
    );

    return () => controller.abort();
  }, [requestedId, setState, context, nameFriend]);

  useEffect(() => {
    if (entryId === undefined) return;

    const controller = new AbortController();

    loadResult(entryId, context.survey, { signal: controller.signal }).then(
      (load) => {
        if (!controller.signal.aborted) {
          setState((current) =>
            receiveAnotherFriend(current, entryId, load, context, nameFriend),
          );
        }
      },
    );

    return () => controller.abort();
  }, [entryId, setState, context, nameFriend]);

  useEffect(() => {
    if (!stored) return;

    const controller = new AbortController();

    Promise.all(
      toStoredFriends(stored, context.result.id).map(({ resultId }) =>
        loadResult(resultId, context.survey, { signal: controller.signal }),
      ),
    ).then((loads) => {
      if (!controller.signal.aborted) {
        setState((current) =>
          receiveStoredFriends(current, loads, context, nameFriend),
        );
      }
    });

    return () => controller.abort();
  }, [stored, setState, context, nameFriend]);
};
