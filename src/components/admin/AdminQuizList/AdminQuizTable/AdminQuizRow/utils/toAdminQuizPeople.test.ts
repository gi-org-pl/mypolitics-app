import { describe, expect, it } from "vitest";

import { toAdminQuizPeople } from "./toAdminQuizPeople";

const SENDERS = new Map([["account-1", "Alicja Nowak"]]);

describe("toAdminQuizPeople", () => {
  it("names the account that sent the quiz", () => {
    expect(
      toAdminQuizPeople(
        { type: "COMMUNITY", ownerAccountId: "account-1" },
        SENDERS,
      ),
    ).toEqual({ names: ["Alicja Nowak"], isSender: true });
  });

  it("names nobody while the account is not known", () => {
    expect(
      toAdminQuizPeople(
        { type: "COMMUNITY", ownerAccountId: "account-2" },
        SENDERS,
      ),
    ).toBeUndefined();
  });

  describe("given a quiz nobody sent", () => {
    it("names myPolitics for an official one", () => {
      expect(toAdminQuizPeople({ type: "OFFICIAL" }, SENDERS)).toEqual({
        names: ["myPolitics"],
        isSender: true,
      });
    });

    it("names nobody for one of the community", () => {
      expect(toAdminQuizPeople({ type: "COMMUNITY" }, SENDERS)).toBeUndefined();
    });
  });

  describe("given senders that may not be known", () => {
    it("names nobody", () => {
      expect(
        toAdminQuizPeople({ type: "OFFICIAL", ownerAccountId: "account-1" }),
      ).toBeUndefined();
    });
  });
});
