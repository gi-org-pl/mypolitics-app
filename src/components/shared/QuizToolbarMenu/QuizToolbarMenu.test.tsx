import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarMenu } from "./QuizToolbarMenu";

const toOptions = (chosen: string[]) =>
  [
    { value: "short", label: "do 10 min", minutes: 10, count: 6 },
    { value: "medium", label: "11-20 min", minutes: 20, count: 5 },
    { value: "long", label: "20+ min", minutes: 40, count: 2 },
  ].map(({ minutes, ...option }) => ({
    ...option,
    icon: { kind: "clock" as const, minutes, color: "#0092B8" },
    isChosen: chosen.includes(option.value),
  }));

const renderMenu = (chosen: string[] = []) => {
  const onToggle = vi.fn();

  renderWithI18n(
    <>
      <QuizToolbarMenu
        label="Czas"
        options={toOptions(chosen)}
        onToggle={onToggle}
      />
      <button type="button">Dalej</button>
    </>,
  );

  return onToggle;
};

describe("<QuizToolbarMenu />", () => {
  describe("given nothing chosen", () => {
    it("is a closed button with the name of the filter", () => {
      renderMenu();

      const button = screen.getByRole("button", { name: "Czas" });

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).not.toHaveAttribute("aria-controls");
      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });
  });

  describe("given chosen options", () => {
    it("names the filter, the first option and how many more there are", () => {
      renderMenu(["short", "long"]);

      expect(
        screen.getByRole("button", { name: "Czas do 10 min +1" }),
      ).toBeInTheDocument();
    });
  });

  describe("when it is opened and an option is pressed", () => {
    it("passes the option on and stays open for the next one", () => {
      const onToggle = renderMenu();
      const button = screen.getByRole("button", { name: "Czas" });

      fireEvent.click(button);

      const panel = screen.getByRole("group", { name: "Czas" });

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(button).toHaveAttribute("aria-controls", panel.id);

      fireEvent.click(screen.getByRole("button", { name: /^11-20 min/ }));

      expect(onToggle).toHaveBeenCalledWith("medium");
      expect(panel).toBeInTheDocument();
    });
  });

  describe("when it is used with the keyboard", () => {
    it("goes from the button into the options, and Escape gives the focus back", async () => {
      const user = userEvent.setup();

      renderMenu();
      await user.tab();
      await user.keyboard("{Enter}");
      await user.tab();

      expect(screen.getByRole("button", { name: /^do 10 min/ })).toHaveFocus();

      await user.keyboard("{Escape}");

      expect(screen.queryByRole("group")).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Czas" })).toHaveFocus();
    });

    it("closes when the focus goes on past its options", async () => {
      const user = userEvent.setup();

      renderMenu();
      await user.click(screen.getByRole("button", { name: "Czas" }));
      await user.tab();
      await user.tab();
      await user.tab();
      await user.tab();

      expect(screen.getByRole("button", { name: "Dalej" })).toHaveFocus();
      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });
  });
});
