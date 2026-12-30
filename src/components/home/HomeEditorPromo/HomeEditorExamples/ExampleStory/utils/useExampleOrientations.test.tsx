import { describe, expect, it } from "vitest";

import { HOME_EDITOR_EXAMPLES } from "@/constants/home-editor-examples";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useExampleOrientations } from "./useExampleOrientations";

const getFirst = (id: "commune" | "class") => {
  const { result } = renderHookWithI18n(() =>
    useExampleOrientations(HOME_EDITOR_EXAMPLES[id].orientations),
  );

  return result.current[0];
};

describe("useExampleOrientations()", () => {
  it("gives an orientation its translated name, its colour and its icon", () => {
    expect(getFirst("commune")).toEqual({
      id: "prosument",
      type: "identity",
      name: "Prosument",
      color: "#C9A227",
      avatar: undefined,
      imageUrl: toOrientationIconUrl("fa-solar-panel", "#C9A227"),
    });
  });

  it("draws a character with its portrait", () => {
    expect(getFirst("class")).toMatchObject({
      type: "character",
      name: "Wokulski",
      avatar: {
        kind: "drawing",
        config: HOME_EDITOR_EXAMPLES.class.orientations[0].figure,
      },
    });
  });
});
