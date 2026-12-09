import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { QuizListActiveFilterChip } from "./QuizListActiveFilterChip";

const renderChip = () => {
  const handleRemove = vi.fn();

  render(
    <I18nProvider i18n={i18n}>
      <QuizListActiveFilterChip
        label="Wynik: Tożsamość"
        onRemove={handleRemove}
      />
    </I18nProvider>,
  );

  return handleRemove;
};

describe("<QuizListActiveFilterChip />", () => {
  describe("given a chosen option", () => {
    it("shows the option with its group", () => {
      renderChip();

      expect(screen.getByRole("button")).toHaveTextContent("Wynik: Tożsamość");
    });

    it("is named as the action of taking the option back", () => {
      renderChip();

      expect(
        screen.getByRole("button", { name: "Usuń filtr Wynik: Tożsamość" }),
      ).toBeInTheDocument();
    });
  });

  describe("when it is pressed", () => {
    it("takes the option back", () => {
      const handleRemove = renderChip();

      fireEvent.click(screen.getByRole("button"));

      expect(handleRemove).toHaveBeenCalledTimes(1);
    });
  });
});
