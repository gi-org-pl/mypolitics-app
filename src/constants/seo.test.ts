import { describe, expect, it } from "vitest";

import { LEGAL_DOCUMENT_PATHS } from "./legal";
import { INDEXABLE_PATHS, PRERENDER_PATHS } from "./seo";

describe("INDEXABLE_PATHS", () => {
  it("lists every legal document", () => {
    expect(INDEXABLE_PATHS).toEqual(
      expect.arrayContaining(Object.values(LEGAL_DOCUMENT_PATHS)),
    );
  });

  it("lists no address twice", () => {
    expect(new Set(INDEXABLE_PATHS).size).toBe(INDEXABLE_PATHS.length);
  });

  it("lists no result, which is never indexed", () => {
    expect(INDEXABLE_PATHS.some((path) => path.startsWith("/results"))).toBe(
      false,
    );
  });
});

describe("PRERENDER_PATHS", () => {
  it("prerenders every indexable page", () => {
    expect(PRERENDER_PATHS).toEqual(
      expect.arrayContaining([...INDEXABLE_PATHS]),
    );
  });
});
