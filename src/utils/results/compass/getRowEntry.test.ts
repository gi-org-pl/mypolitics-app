import { describe, expect, it } from "vitest";

import type { NolanPole } from "@/components/results/NolanChart/NolanChart.types";
import { getRowEntry } from "./getRowEntry";

const ARROW = "/assets/arrow-left-white.svg";

const pole: NolanPole = {
  entry: {
    orientation: {
      id: "left",
      type: "ideology",
      name: "Lewica",
      imageUrl: "https://example.com/left.svg",
      avatar: { kind: "emoji", emoji: "🌹" },
      color: "#111111",
    },
    value: 77,
  },
  names: { moderate: "Umiarkowana lewica" },
};

describe("getRowEntry()", () => {
  it("replaces the orientation colour with the given one", () => {
    expect(getRowEntry(pole, ARROW, "#36db8b").orientation.color).toBe(
      "#36db8b",
    );
  });

  it("drops the orientation colour when none is given", () => {
    expect(getRowEntry(pole, ARROW).orientation.color).toBeUndefined();
  });

  it("draws the arrow of the side in place of the orientation's image and avatar", () => {
    const { orientation } = getRowEntry(pole, ARROW);

    expect(orientation.imageUrl).toBe(ARROW);
    expect(orientation.avatar).toBeUndefined();
  });

  it("keeps the orientation's identity, name and the value of the side", () => {
    expect(getRowEntry(pole, ARROW)).toMatchObject({
      orientation: { id: "left", type: "ideology", name: "Lewica" },
      value: 77,
    });
  });

  it("leaves the pole untouched", () => {
    getRowEntry(pole, ARROW, "#36db8b");

    expect(pole.entry.orientation).toMatchObject({
      color: "#111111",
      imageUrl: "https://example.com/left.svg",
      avatar: { kind: "emoji", emoji: "🌹" },
    });
  });
});
