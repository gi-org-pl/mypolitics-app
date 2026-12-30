import { describe, expect, it } from "vitest";

import { getCrowdPlace } from "./getCrowdPlace";

describe("getCrowdPlace()", () => {
  it("puts six people in one row on a phone", () => {
    const lefts = [0, 1, 2, 3, 4, 5].map(
      (index) => getCrowdPlace(index)["--row-left"],
    );

    expect(lefts).toEqual(["8.3%", "25%", "41.7%", "58.3%", "75%", "91.7%"]);
    expect(getCrowdPlace(0)["--row-top"]).toBe("calc(100% - var(--foot) / 2)");
  });

  it("puts them in rows of two from the tablet up", () => {
    expect(getCrowdPlace(3)).toMatchObject({
      "--block-left": "calc((100% - 21rem) * 0.75)",
      "--block-top": "50%",
    });
    expect(getCrowdPlace(4)).toMatchObject({
      "--block-left": "calc((100% - 21rem) * 0.25)",
      "--block-top": "83.3%",
    });
  });
});
