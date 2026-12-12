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

  describe("given a save that failed", () => {
    it("says so", () => {
      renderTags({ failure: { kind: "failed" } });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się zapisać tematów. Spróbuj ponownie.",
      );
    });
  });
});
