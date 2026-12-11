import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizSlugRow } from "./AdminQuizSlugRow";

const renderRow = (
  props: Partial<Parameters<typeof AdminQuizSlugRow>[0]> = {},
) => {
  const onMakeMain = vi.fn();
  const onRemove = vi.fn();

  renderWithI18n(
    <ul>
      <AdminQuizSlugRow
        slug="woda"
        isMain={false}
        isDisabled={false}
        onMakeMain={onMakeMain}
        onRemove={onRemove}
        {...props}
      />
    </ul>,
  );

  return { onMakeMain, onRemove };
};

describe("<AdminQuizSlugRow />", () => {
  describe("given the main address", () => {
    it("shows its path marked as the main one, with no way to make it main", () => {
      renderRow({ isMain: true });

      expect(screen.getByRole("listitem")).toHaveTextContent("/quizzes/woda");
      expect(screen.getByText("główny")).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /Ustaw jako główny/ }),
      ).toBeNull();
    });
  });

  describe("given another address", () => {
    it("makes it the main one with a press", () => {
      const { onMakeMain } = renderRow();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Ustaw jako główny: /quizzes/woda",
        }),
      );

      expect(onMakeMain).toHaveBeenCalledTimes(1);
      expect(screen.queryByText("główny")).toBeNull();
    });
  });

  describe("when its remove button is pressed", () => {
    it("asks to remove it", () => {
      const { onRemove } = renderRow({ isMain: true });

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń: /quizzes/woda" }),
      );

      expect(onRemove).toHaveBeenCalledTimes(1);
    });
  });

  describe("while a save runs", () => {
    it("cannot be made the main one", () => {
      renderRow({ isDisabled: true });

      expect(
        screen.getByRole("button", {
          name: "Ustaw jako główny: /quizzes/woda",
        }),
      ).toBeDisabled();
    });
  });
});
