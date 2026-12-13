import { describe, expect, it } from "vitest";

import type { OrientationDraft } from "@/types/quiz-draft";

import { getUsedPartyLogos } from "./getUsedPartyLogos";

const KO = "https://assets.mypolitics.pl/assets/library/party-ko.1083124a.svg";

const orientation = (
  id: string,
  config: OrientationDraft["config"],
): OrientationDraft => ({
  id,
  kind: "organisation",
  position: 0,
  linkedOrientationIds: [],
  config,
  copies: [],
});

describe("getUsedPartyLogos()", () => {
  it("gives the id of each party logo the other orientations are drawn with, once", () => {
    expect(
      getUsedPartyLogos(
        [
          orientation("a", [{ key: "image", value: KO }]),
          orientation("b", [{ key: "image", value: KO }]),
          orientation("c", [
            {
              key: "image",
              value:
                "https://assets.mypolitics.pl/assets/library/party-pis.40dc337e.svg",
            },
          ]),
        ],
        "c",
      ),
    ).toEqual(["party-ko"]);
  });

  it("leaves out a logo behind an icon or an avatar, and other images", () => {
    expect(
      getUsedPartyLogos(
        [
          orientation("a", [
            { key: "image", value: KO },
            { key: "icon", value: "fa-dove" },
          ]),
          orientation("b", [
            { key: "image", value: KO },
            { key: "avatar.style", value: "01" },
          ]),
          orientation("c", [
            { key: "image", value: "https://example.org/logo.png" },
          ]),
        ],
        undefined,
      ),
    ).toEqual([]);
  });
});
