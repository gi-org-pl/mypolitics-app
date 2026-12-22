import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizTags } from "./AdminQuizTags";

const renderTags = (
  props: Partial<Parameters<typeof AdminQuizTags>[0]> = {},
) => {
  const onToggle = vi.fn();

  renderWithI18n(
    <AdminQuizTags tags={["history"]} onToggle={onToggle} {...props} />,
  );

  return { onToggle, group: screen.getByRole("group", { name: "Tematy" }) };
};

describe("<AdminQuizTags />", () => {
  describe("given the tags of a quiz", () => {
    it("offers every topic under its heading, the quiz's own pressed", () => {
      const { group } = renderTags();

      expect(
        within(group).getByRole("button", { name: "Historia" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        within(group).getByRole("button", { name: "Wybory" }),
      ).toHaveAttribute("aria-pressed", "false");
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("given a tag the dictionary does not know", () => {
    it("shows it by its stored text, pressed", () => {
      const { group } = renderTags({ tags: ["podatki"] });

      expect(
        within(group).getByRole("button", { name: "podatki" }),
      ).toHaveAttribute("aria-pressed", "true");
    });
  });

  describe("when a topic is pressed", () => {
    it("passes its id on", () => {
      const { onToggle } = renderTags();

      fireEvent.click(screen.getByRole("button", { name: "Rozrywka" }));

      expect(onToggle).toHaveBeenCalledWith("entertainment");
    });
  });

  describe("given a quiz with a special tag", () => {
    it("shows it apart from the topics, as a switch that is on", () => {
      const { group } = renderTags({ tags: ["history", "featured"] });
      const special = screen.getByRole("region", { name: "Tagi specjalne" });

      expect(
        within(group).queryByRole("button", { name: "Wyróżnione" }),
      ).toBeNull();
      expect(
        within(special).getByRole("switch", { name: "Wyróżnione" }),
      ).toBeChecked();
      expect(
        within(special).getByRole("switch", { name: "Na liście" }),
      ).not.toBeChecked();
    });
  });

  describe("given a quiz with a funding tag", () => {
    it("shows it in the group of the funders only, as a switch that is on", () => {
      const { group } = renderTags({ tags: ["history", "funding-proo"] });
      const funding = screen.getByRole("region", { name: "Finansowanie" });

      expect(
        within(group).queryByRole("button", { name: /PROO|funding/ }),
      ).toBeNull();
      expect(
        within(funding).getByRole("switch", { name: "PROO" }),
      ).toBeChecked();
      expect(
        within(funding).getByRole("switch", { name: "Fundusz Młodzieżowy" }),
      ).not.toBeChecked();
      expect(screen.getAllByRole("switch", { name: "PROO" })).toHaveLength(1);
    });
  });

  describe("when a special tag is switched", () => {
    it("passes its id on", () => {
      const { onToggle } = renderTags();

      fireEvent.click(screen.getByRole("switch", { name: "Na liście" }));

      expect(onToggle).toHaveBeenCalledWith("listing");
    });
  });

  describe("given a save that failed", () => {
    it("says so", () => {
      renderTags({ failure: { kind: "failed" } });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się zapisać tagów. Spróbuj ponownie.",
      );
    });
  });
});
