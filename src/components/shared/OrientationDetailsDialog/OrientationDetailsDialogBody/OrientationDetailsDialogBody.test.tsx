import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDetailsDialogBody } from "./OrientationDetailsDialogBody";

describe("<OrientationDetailsDialogBody />", () => {
  describe("given everything an orientation can have", () => {
    it("reads its kind first, then its slogan and its description, and links its web page", () => {
      const { container } = renderWithI18n(
        <OrientationDetailsDialogBody
          descriptionId="opis"
          type="party"
          details={{
            name: "Zieloni",
            slogan: "Klimat",
            text: `Pierwszy wiersz.
Drugi wiersz.`,
            websiteUrl: "https://partiazieloni.pl",
          }}
        />,
      );

      const description = container.querySelector("#opis") as HTMLElement;

      expect(
        [...description.children].map((child) => child.textContent),
      ).toEqual([
        "Partia",
        "Klimat",
        `Pierwszy wiersz.
Drugi wiersz.`,
      ]);
      expect(screen.getByText("Partia")).toHaveClass("sr-only");
      expect(screen.getByText(/Pierwszy wiersz/)).toHaveClass(
        "whitespace-pre-line",
      );

      const link = screen.getByRole("link", { name: "Strona internetowa" });

      expect(description).not.toContainElement(link);
      expect(link).toHaveAttribute("href", "https://partiazieloni.pl");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  describe("given an orientation of no known kind with only a description", () => {
    it("shows the description alone, with no link", () => {
      const { container } = renderWithI18n(
        <OrientationDetailsDialogBody
          descriptionId="opis"
          type="other"
          details={{ name: "Inna", text: "Opis." }}
        />,
      );

      expect(container.querySelector("#opis")?.textContent).toBe("Opis.");
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });
});
