import { renderHook, waitFor } from "@testing-library/react";
import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getResult } from "@/services/api/client/getResult";
import { ComparisonMode } from "@/types/comparison";
import { ResultLoadStatus } from "@/types/survey";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";

import {
  FRIEND_ID,
  fetchingFriend,
  friendComparison,
  moduleFriendResult,
  moduleSecondFriendResult,
  moduleTaker,
  nameFriend,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";
import { useComparisonReads } from "./useComparisonReads";

vi.mock("@/services/api/client/getResult");

const getResultMock = vi.mocked(getResult);

// The reads, with the state they hand results to.
const renderReads = (initial: ComparisonState) =>
  renderHook(() => {
    const [state, setState] = useState(initial);

    useComparisonReads({ state, setState, context: moduleTaker, nameFriend });

    return state;
  });

describe("useComparisonReads()", () => {
  beforeEach(() => {
    getResultMock.mockReset();
    getResultMock.mockImplementation(async (id) => ({
      status: ResultLoadStatus.Ready,
      result:
        id === SECOND_FRIEND_ID ? moduleSecondFriendResult : moduleFriendResult,
    }));
  });

  describe("given the result of a friend on the way", () => {
    it("asks for it and starts the comparison", async () => {
      const { result } = renderReads(fetchingFriend);

      await waitFor(() => expect(result.current).toEqual(friendComparison));
      expect(getResultMock).toHaveBeenCalledExactlyOnceWith(FRIEND_ID, {
        signal: expect.any(AbortSignal),
      });
    });
  });

  describe("given the result of a friend the API stored long ago and never calculated", () => {
    it("compares with the scores calculated here, after one read", async () => {
      getResultMock.mockResolvedValue({
        status: ResultLoadStatus.Ready,
        result: {
          ...moduleFriendResult,
          isCalculated: false,
          scores: {},
          createdAt: "2025-01-01T21:36:58Z",
        },
      });

      const { result } = renderReads(fetchingFriend);

      await waitFor(() =>
        expect(result.current.status).toBe(ComparisonStatus.Comparing),
      );
      expect(
        result.current.status === ComparisonStatus.Comparing &&
          result.current.friends[0].result.isCalculated,
      ).toBe(true);
      expect(getResultMock).toHaveBeenCalledTimes(1);
    });
  });

  describe("given one more friend asked for through the entry", () => {
    it("asks for them and adds them", async () => {
      const { result } = renderReads({
        ...friendComparison,
        entry: { friendId: SECOND_FRIEND_ID, requestedId: SECOND_FRIEND_ID },
      });

      await waitFor(() =>
        expect(
          result.current.status === ComparisonStatus.Comparing &&
            result.current.friends,
        ).toHaveLength(2),
      );
    });
  });

  describe("given friends kept in this browser", () => {
    it("asks for every one of them at once, and runs the comparison again", async () => {
      const stored = addComparedPerson(
        addComparedPerson(
          createStoredComparison(ComparisonMode.Friend),
          FRIEND_ID,
          5,
        ),
        SECOND_FRIEND_ID,
        5,
      );
      const { result } = renderReads({
        status: ComparisonStatus.Restoring,
        mode: ComparisonMode.Friend,
        friendId: "",
        stored,
      });

      await waitFor(() =>
        expect(result.current.status).toBe(ComparisonStatus.Comparing),
      );
      expect(getResultMock).toHaveBeenCalledTimes(2);
    });
  });

  describe("given nothing waited for", () => {
    it("asks for nothing", () => {
      renderReads(friendComparison);

      expect(getResultMock).not.toHaveBeenCalled();
    });
  });
});
