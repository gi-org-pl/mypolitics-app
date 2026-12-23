import { describe, expect, it } from "vitest";

import { getCssUrls } from "./getCssUrls";

describe("getCssUrls()", () => {
  it.each([
    ["none", []],
    ["url(a.svg)", ["a.svg"]],
    [`url( "a.svg" ), url('b.svg')`, ["a.svg", "b.svg"]],
    ['url("a.woff2") format("woff2")', ["a.woff2"]],
  ])("reads the addresses of %s", (value, urls) => {
    expect(getCssUrls(value)).toEqual(urls);
  });
});
