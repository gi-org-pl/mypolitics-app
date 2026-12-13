import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { AuthDialogContext } from "@/utils/auth/authDialogContext";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EditorLandingGeneralPage, { meta } from "./create._index";

describe("<EditorLandingGeneralPage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderWithI18n(
        <AuthDialogContext value={() => () => undefined}>
          <MemoryRouter>
            <EditorLandingGeneralPage />
          </MemoryRouter>
        </AuthDialogContext>,
      );

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Twój quiz na myPolitics"]);
    });
  });
});

describe("meta of the page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title and canonical address", () => {
    expect(tags).toContainEqual({ title: "Stwórz własny quiz | myPolitics" });
    expect(tags).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: "https://mypolitics.pl/create",
    });
  });
});
