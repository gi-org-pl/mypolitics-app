import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import HowItWorksRoute, { meta } from "./how-it-works";

describe("<HowItWorksRoute />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderWithI18n(
        <MemoryRouter>
          <HowItWorksRoute />
        </MemoryRouter>,
      );

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Jak działa algorytm myPolitics"]);
    });
  });
});

describe("meta of the page", () => {
  it("gives it its own title and canonical address", () => {
    const tags = meta({
      matches: [{ meta: getSiteMeta() }, { meta: [] }],
    } as unknown as Parameters<typeof meta>[0]);

    expect(tags).toContainEqual({
      title: "Jak działa algorytm myPolitics | myPolitics",
    });
    expect(tags).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: "https://mypolitics.pl/how-it-works",
    });
  });
});
