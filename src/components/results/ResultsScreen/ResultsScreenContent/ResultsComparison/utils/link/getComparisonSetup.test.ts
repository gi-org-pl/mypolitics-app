import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";
import { rememberOwnResult } from "@/utils/comparison/own-results/rememberOwnResult";
import { renameComparedPerson } from "@/utils/comparison/people/renameComparedPerson";
import { writeStoredComparison } from "@/utils/comparison/people/writeStoredComparison";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

import {
  FRIEND_ID,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { getComparisonSetup } from "./getComparisonSetup";

const LINK_KEY = `link:${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}`;
const kept = {
  mode: ComparisonMode.Friend,
  people: [{ resultId: SECOND_FRIEND_ID, slot: 0, name: "Ola" }],
  isLettered: false,
};

const createStorage = () => toJsonStorage<unknown>(createMemoryStorage());

const ownStorage = () => {
  const storage = createStorage();

  rememberOwnResult(storage, { surveyId: "quiz", resultId: TAKER_ID });

  return storage;
};

describe("getComparisonSetup()", () => {
  describe("given no link", () => {
    it("starts from the comparison kept for the result", () => {
      const storage = createStorage();

      writeStoredComparison(storage, TAKER_ID, kept);

      expect(getComparisonSetup(storage, TAKER_ID)).toEqual({
        key: TAKER_ID,
        stored: kept,
        isLinkMerged: false,
      });
    });
  });

  describe("given a link of the result alone", () => {
    it("starts as without a link", () => {
      expect(
        getComparisonSetup(createStorage(), TAKER_ID, [{ resultId: TAKER_ID }]),
      ).toEqual({ key: TAKER_ID, stored: undefined, isLinkMerged: false });
    });
  });

  describe("given a link opened on a result of this browser", () => {
    it("adds the people of the link to the comparison kept for it", () => {
      const storage = ownStorage();

      writeStoredComparison(storage, TAKER_ID, kept);

      const setup = getComparisonSetup(storage, TAKER_ID, [
        { resultId: TAKER_ID },
        { resultId: FRIEND_ID },
        { resultId: SECOND_FRIEND_ID },
      ]);

      expect(setup.key).toBe(TAKER_ID);
      expect(setup.isLinkMerged).toBe(true);
      expect(setup.stored?.people).toEqual([
        { resultId: SECOND_FRIEND_ID, slot: 0, name: "Ola" },
        { resultId: FRIEND_ID, slot: 1 },
      ]);
    });

    it("gives the people it adds the names of the link, and keeps the names given here", () => {
      const storage = ownStorage();

      writeStoredComparison(storage, TAKER_ID, kept);

      expect(
        getComparisonSetup(storage, TAKER_ID, [
          { resultId: TAKER_ID, name: "Adam" },
          { resultId: SECOND_FRIEND_ID, name: "Aleksandra" },
          { resultId: FRIEND_ID, name: "Kasia" },
        ]).stored?.people,
      ).toEqual([
        { resultId: SECOND_FRIEND_ID, slot: 0, name: "Ola" },
        { resultId: FRIEND_ID, slot: 1, name: "Kasia" },
      ]);
    });

    it("starts a comparison with friends when none is kept", () => {
      const setup = getComparisonSetup(ownStorage(), TAKER_ID, [
        { resultId: FRIEND_ID },
        { resultId: TAKER_ID },
      ]);

      expect(setup.stored).toEqual({
        mode: ComparisonMode.Friend,
        people: [{ resultId: FRIEND_ID, slot: 0 }],
        isLettered: false,
      });
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    it("keeps everyone of it under the link, the result of the page first", () => {
      expect(
        getComparisonSetup(createStorage(), TAKER_ID, [
          { resultId: FRIEND_ID },
          { resultId: TAKER_ID },
          { resultId: SECOND_FRIEND_ID },
        ]),
      ).toEqual({
        key: LINK_KEY,
        stored: createLinkedComparison([
          { resultId: TAKER_ID },
          { resultId: FRIEND_ID },
          { resultId: SECOND_FRIEND_ID },
        ]),
        isLinkMerged: false,
      });
    });

    it("starts from the copy kept for the link, with the names given here", () => {
      const storage = createStorage();
      const renamed = renameComparedPerson(
        createLinkedComparison([
          { resultId: TAKER_ID },
          { resultId: FRIEND_ID },
          { resultId: SECOND_FRIEND_ID },
        ]),
        FRIEND_ID,
        "Ola",
      );

      writeStoredComparison(storage, LINK_KEY, renamed);

      expect(
        getComparisonSetup(storage, TAKER_ID, [
          { resultId: TAKER_ID },
          { resultId: FRIEND_ID },
          { resultId: SECOND_FRIEND_ID },
        ]).stored,
      ).toEqual(renamed);
    });

    it("gives its people the names of the link", () => {
      expect(
        getComparisonSetup(createStorage(), TAKER_ID, [
          { resultId: TAKER_ID, name: "Adam" },
          { resultId: FRIEND_ID, name: "Ola" },
        ]).stored?.people,
      ).toEqual([
        { resultId: TAKER_ID, slot: 0, name: "Adam" },
        { resultId: FRIEND_ID, slot: 1, name: "Ola" },
      ]);
    });

    it("leaves the comparison kept for the result alone", () => {
      const storage = createStorage();

      writeStoredComparison(storage, TAKER_ID, kept);

      expect(
        getComparisonSetup(storage, TAKER_ID, [
          { resultId: TAKER_ID },
          { resultId: FRIEND_ID },
        ]).key,
      ).toBe(`link:${TAKER_ID}.${FRIEND_ID}`);
    });
  });
});
