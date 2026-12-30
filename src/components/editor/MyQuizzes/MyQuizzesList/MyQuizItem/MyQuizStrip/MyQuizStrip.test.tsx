import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizStrip } from "./MyQuizStrip";
import type { MyQuizStripProps } from "./MyQuizStrip.types";

const NOTE = "Pytanie 4 podpowiada odpowiedź.";

const render = (props: Partial<MyQuizStripProps>) => {
  const onOpen = vi.fn();

  renderWithI18n(
    <MyQuizStrip title="Miasto" layout="row" onOpen={onOpen} {...props} />,
  );

  return onOpen;
};

describe("<MyQuizStrip />", () => {
  describe.each([
    [1, "Uzupełnij 1 rzecz, aby wysłać"],
    [3, "Uzupełnij 3 rzeczy, aby wysłać"],
  ])("given a draft with %i things to complete", (blockingCount, text) => {
    it("says so before the note, with the way into the editor", () => {
      const onOpen = render({
        check: { blockingCount, needsChoice: true },
        note: NOTE,
      });

      expect(screen.getByText(text)).toBeVisible();
      expect(screen.queryByText(NOTE)).toBeNull();

      fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));

      expect(onOpen).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a draft that waits for a choice of the editor", () => {
    it("names the choice and opens the editor", () => {
      const onOpen = render({ check: { blockingCount: 0, needsChoice: true } });

      expect(
        screen.getByText("Wybierz: nowy quiz czy nowa wersja"),
      ).toBeVisible();
      fireEvent.click(
        screen.getByRole("button", { name: "Otwórz w edytorze: Miasto" }),
      );

      expect(onOpen).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a reviewer's note", () => {
    it("keeps it to one line", () => {
      render({ note: NOTE });

      expect(screen.getByText(NOTE)).toHaveClass("truncate");
    });
  });

  describe("while the batch runs", () => {
    it("does not leave for the editor", () => {
      render({ note: NOTE, isDisabled: true });

      expect(
        screen.getByRole("button", { name: "Popraw: Miasto" }),
      ).toBeDisabled();
    });
  });

  describe("while the copy is on its way", () => {
    it("says the button is busy", () => {
      render({ note: NOTE, isCopying: true });

      expect(
        screen.getByRole("button", { name: "Popraw: Miasto" }),
      ).toHaveAttribute("aria-busy", "true");
    });
  });
});
