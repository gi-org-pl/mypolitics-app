import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { LegalDocumentTocItem } from "./LegalDocumentTocItem";

const renderItem = (level: number) =>
  render(
    <MemoryRouter initialEntries={["/privacy"]}>
      <ul>
        <LegalDocumentTocItem
          id="prawa"
          text="Prawa użytkownika"
          level={level}
        />
      </ul>
    </MemoryRouter>,
  );

describe("<LegalDocumentTocItem />", () => {
  describe("given a section", () => {
    it("links its text to its anchor", () => {
      renderItem(2);

      expect(
        screen.getByRole("link", { name: "Prawa użytkownika" }),
      ).toHaveAttribute("href", "/privacy#prawa");
    });

    it("is not indented", () => {
      renderItem(2);

      expect(screen.getByRole("listitem")).not.toHaveClass("pl-4");
    });

    it("shows keyboard focus as the shared outline", () => {
      renderItem(2);

      expect(screen.getByRole("link")).toHaveClass(
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });
  });

  describe("given a part of a section", () => {
    it("is indented under it", () => {
      renderItem(3);

      expect(screen.getByRole("listitem")).toHaveClass("pl-4");
    });
  });
});
