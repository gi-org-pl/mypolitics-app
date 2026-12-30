import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";

import { getHowItWorksPageMeta } from "./getHowItWorksPageMeta";

describe("getHowItWorksPageMeta()", () => {
  const tags = getHowItWorksPageMeta([
    { meta: getSiteMeta() },
    { meta: [] },
  ] as unknown as Parameters<typeof getHowItWorksPageMeta>[0]);

  it("gives the page its own title, description and canonical address", () => {
    expect(tags).toContainEqual({
      title: "Jak działa algorytm myPolitics | myPolitics",
    });
    expect(tags).toContainEqual({
      name: "description",
      content: expect.stringContaining("jak z odpowiedzi w quizie"),
    });
    expect(tags).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: "https://mypolitics.pl/how-it-works",
    });
  });

  it("describes the page and the trail from home to search engines", () => {
    const types = JSON.stringify(tags);

    for (const type of ["Organization", "WebPage", "BreadcrumbList"]) {
      expect(types).toContain(type);
    }
  });
});
