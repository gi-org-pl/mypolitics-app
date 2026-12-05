import { describe, expect, it } from "vitest";

import { AgreementLevel } from "@/types/comparison";

import {
  groupComparison,
  moduleTaker,
} from "../../../ResultsComparison.fixtures";
import { toPairRows } from "./toPairRows";

describe("toPairRows()", () => {
  describe("given the taker and two friends", () => {
    it("pairs each person with everyone before them, the taker first", () => {
      // The first friend agrees with the taker on 25%; the second answered as
      // the taker did, so 100% with the taker and 25% with the first friend.
      expect(
        toPairRows(
          moduleTaker.survey,
          moduleTaker.result.answers,
          groupComparison.friends,
        ),
      ).toEqual([
        [
          {
            first: 0,
            second: 1,
            score: 25,
            level: AgreementLevel.StrongDifference,
          },
        ],
        [
          {
            first: 0,
            second: 2,
            score: 100,
            level: AgreementLevel.StrongAgreement,
          },
          {
            first: 1,
            second: 2,
            score: 25,
            level: AgreementLevel.StrongDifference,
          },
        ],
      ]);
    });
  });
});
