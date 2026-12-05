import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { PATHS } from "@/constants/paths";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import NotFound, { meta } from "./$";

const renderPage = () =>
  renderWithI18n(
    <MemoryRouter initialEntries={["/nie-ma-takiej-strony"]}>
      <NotFound />
    </MemoryRouter>,
  );

describe("<NotFound /> page", () => {
  describe("when a user lands on an unknown route", () => {
    it("renders the Error404 component", () => {
      renderPage();

      expect(
        screen.getByRole("heading", { level: 1, name: /to jest błąd 404/i }),
      ).toBeInTheDocument();
    });

    it("offers the way back to the home page", () => {
      renderPage();

      expect(
        screen.getByRole("link", { name: /strona główna/i }),
      ).toHaveAttribute("href", PATHS.home);
    });
  });
});

describe("meta of the not-found page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title", () => {
    expect(tags).toContainEqual({
      title: "Nie znaleziono strony | myPolitics",
    });
  });

  it("asks search engines not to index it and gives no canonical address", () => {
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
    expect(tags.some((tag) => "rel" in tag && tag.rel === "canonical")).toBe(
      false,
    );
  });
});

describe("structured data of the not-found page", () => {
  it("has none", () => {
    const tags = meta({
      matches: [{ meta: getSiteMeta() }, { meta: [] }],
    } as unknown as Parameters<typeof meta>[0]);

    expect(tags.some((tag) => "script:ld+json" in tag)).toBe(false);
  });
});
