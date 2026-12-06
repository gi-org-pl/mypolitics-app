import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizNote } from "./MyQuizNote";

describe("<MyQuizNote />", () => {
  describe("given a reviewer's note and a way to fix it", () => {
    it("shows the note under its heading and fixes on 'Popraw'", () => {
      const onFix = vi.fn();

      renderWithI18n(
        <MyQuizNote
          note="Pytanie 4 podpowiada odpowiedź."
          title="Miasto"
          layout="card"
          onFix={onFix}
        />,
      );

      expect(screen.getByText("Uwagi ze sprawdzenia")).toBeVisible();
      expect(screen.getByText("Pytanie 4 podpowiada odpowiedź.")).toHaveClass(
        "line-clamp-3",
      );
      fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));
      expect(onFix).toHaveBeenCalled();
    });
  });

  describe("given no way to fix it", () => {
    it("shows the note alone", () => {
      renderWithI18n(<MyQuizNote note="Uwaga" title="Miasto" layout="row" />);

      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("while the copy is on its way", () => {
    it("says the button is busy", () => {
      renderWithI18n(
        <MyQuizNote
          note="Uwaga"
          title="Miasto"
          layout="row"
          isCopying
          onFix={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Popraw: Miasto" }),
      ).toHaveAttribute("aria-busy", "true");
    });
  });
});
