import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { AuthDialogContext } from "@/utils/auth/authDialogContext";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EditorLandingTeachersPage, { meta } from "./tworz.nauczyciele";

describe("<EditorLandingTeachersPage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderWithI18n(
        <AuthDialogContext value={() => () => undefined}>
          <MemoryRouter>
            <EditorLandingTeachersPage />
          </MemoryRouter>
        </AuthDialogContext>,
      );

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Quiz na Twoją lekcję"]);
    });
  });
});

describe("meta of the page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title and canonical address", () => {
    expect(tags).toContainEqual({ title: "Quiz na lekcję | myPolitics" });
    expect(tags).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: "https://mypolitics.pl/tworz/nauczyciele",
    });
  });
});
