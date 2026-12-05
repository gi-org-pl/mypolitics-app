import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDetailsDialogBody } from "./OrientationDetailsDialogBody";

const getText = (container: HTMLElement) =>
  container.querySelector("#opis") as HTMLElement;

describe("<OrientationDetailsDialogBody />", () => {
  describe("given a short and a long description", () => {
    it("shows the short one, and unfolds the long one in place with the module's foot control", () => {
      const { container } = renderWithI18n(
        <OrientationDetailsDialogBody
          descriptionId="opis"
          details={{
            name: "Zieloni",
            shortText: "Krótko.",
            longText: "Długo.",
          }}
        />,
      );

      expect(getText(container).textContent).toBe("Krótko.");

      fireEvent.click(screen.getByRole("button", { name: "Pokaż pełny opis" }));

      expect(getText(container).textContent).toBe("Długo.");
      expect(
        screen.getByRole("button", { name: "Pokaż krótki opis" }),
      ).toHaveAttribute("aria-expanded", "true");

      fireEvent.click(
        screen.getByRole("button", { name: "Pokaż krótki opis" }),
      );

      expect(getText(container).textContent).toBe("Krótko.");
    });
  });

  describe("given one description", () => {
    it("shows it, keeps its line breaks, and has no control", () => {
      const { container } = renderWithI18n(
        <OrientationDetailsDialogBody
          descriptionId="opis"
          details={{ name: "Inna", shortText: "Pierwszy wiersz." }}
        />,
      );

      expect(getText(container).textContent).toBe("Pierwszy wiersz.");
      expect(getText(container)).toHaveClass("whitespace-pre-line");
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  it("stands in the frame of a module card", () => {
    renderWithI18n(
      <OrientationDetailsDialogBody
        descriptionId="opis"
        details={{ name: "Inna", shortText: "Opis." }}
      />,
    );

    expect(screen.getByTestId("orientation-details-body")).toHaveClass(
      "rounded-2xl",
      "ring-1",
      "ring-gi-ash",
    );
  });
});
