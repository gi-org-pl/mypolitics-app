import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { UniversalAxisDetails } from "./UniversalAxisDetails";

const green = createOrientation("green", "Zielony postępowiec", {
  color: "#4eb96f",
  description: "Przyroda i klimat przede wszystkim.",
});
const liberal = createOrientation("liberal", "Liberał", {
  slogan: "Wolność",
});
const bare = createOrientation("bare", "Bez opisu");

describe("<UniversalAxisDetails />", () => {
  describe("given two orientations with details", () => {
    it("puts a button over each mark, named after its orientation", () => {
      renderWithI18n(<UniversalAxisDetails start={green} end={liberal} />);

      const start = screen.getByRole("button", {
        name: "Szczegóły: Zielony postępowiec",
      });
      const end = screen.getByRole("button", { name: "Szczegóły: Liberał" });

      expect(start).toHaveClass("absolute", "top-0", "left-0", "size-8");
      expect(end).toHaveClass("right-0");
      expect(start).toHaveClass(
        "cursor-pointer",
        "rounded-full",
        ...FOCUS_CLASS_NAME.split(" "),
      );
      expect(start).toHaveAttribute("aria-haspopup", "dialog");
      expect(start).toBeEmptyDOMElement();
    });
  });

  describe("when a mark is pressed", () => {
    it("opens the details of its orientation, and closes them again", () => {
      renderWithI18n(<UniversalAxisDetails start={green} end={liberal} />);

      fireEvent.click(
        screen.getByRole("button", { name: "Szczegóły: Zielony postępowiec" }),
      );

      expect(
        screen.getByRole("dialog", { name: "Zielony postępowiec" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Przyroda i klimat przede wszystkim."),
      ).toBeVisible();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("given an orientation without details, or none", () => {
    it("has no button for it", () => {
      renderWithI18n(<UniversalAxisDetails start={bare} />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
