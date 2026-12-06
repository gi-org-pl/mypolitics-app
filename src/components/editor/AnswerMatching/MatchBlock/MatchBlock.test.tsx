import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MATCHED_ANSWERS, MATCHING_GROUPS } from "../AnswerMatching.fixtures";
import { MatchBlock } from "./MatchBlock";
import type { MatchBlockProps } from "./MatchBlock.types";

const drop = vi.hoisted(() => ({ isOver: false, calls: [] as unknown[][] }));

vi.mock("@/utils/editor-dnd/useDropTarget", () => ({
  useDropTarget: (...args: unknown[]) => {
    drop.calls.push(args);
    return { setNodeRef: vi.fn(), isOver: drop.isOver, isRefused: false };
  },
}));

const setup = (props: Partial<MatchBlockProps> = {}) => {
  const onChange = vi.fn();
  const { container } = renderWithI18n(
    <ol>
      <MatchBlock
        questionId="q3"
        answer={MATCHED_ANSWERS[0]}
        groups={MATCHING_GROUPS}
        isFlagged={false}
        isPhone={false}
        onChange={onChange}
        {...props}
      />
    </ol>,
  );

  return { onChange, block: container.querySelector("li") as HTMLElement };
};

describe("<MatchBlock />", () => {
  beforeEach(() => {
    drop.isOver = false;
    drop.calls = [];
  });

  describe("given a matched answer", () => {
    it("shows its step mark, text, weight and orientations, and is the answer's drop target", () => {
      const { block } = setup();

      expect(block.querySelector("img")?.className).toContain("size-5");
      expect(screen.getByText("Zdecydowanie się zgadzam")).toBeTruthy();
      expect(block.textContent).toContain("Waga ×2");
      expect(
        screen.getByRole("button", { name: "Usuń: Śmiałe inwestycje" }),
      ).toBeTruthy();
      expect(screen.queryByText("Nie wpływa na wynik")).toBeNull();
      expect(drop.calls[0]).toEqual([
        "answer:q3:a1",
        "Zdecydowanie się zgadzam",
        ["investments", "green"],
      ]);
      expect(block.className).toContain("border-gi-ash");
    });
  });

  describe("when a pill's remove is pressed", () => {
    it("passes the list without it", () => {
      const { onChange } = setup();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń: Śmiałe inwestycje" }),
      );

      expect(onChange).toHaveBeenCalledWith(["green"]);
    });
  });

  describe("given an answer without orientations", () => {
    it("says it does not count", () => {
      setup({ answer: MATCHED_ANSWERS[2] });

      expect(screen.getByText("Nie wpływa na wynik")).toBeTruthy();
    });
  });

  describe("given an answer without text", () => {
    it("names it as such, dimmed", () => {
      setup({ answer: { ...MATCHED_ANSWERS[2], text: " " } });

      expect(screen.getByText("Odpowiedź bez treści").className).toContain(
        "text-gi-primary/45",
      );
    });
  });

  describe("given a question none of whose answers counts", () => {
    it("has a red edge", () => {
      const { block } = setup({ isFlagged: true });

      expect(block.className).toContain("border-gi-red");
    });
  });

  describe("while a pill it does not hold is over it", () => {
    it("turns ash with a dashed primary edge, even when flagged", () => {
      drop.isOver = true;

      const { block } = setup({ isFlagged: true });

      expect(block.className).toContain("border-dashed");
      expect(block.className).toContain("bg-gi-ash");
      expect(block.className).not.toContain("border-gi-red");
    });
  });

  describe("when the plus is pressed on a computer", () => {
    it("opens the picker under the answer, ticking any number", () => {
      const { onChange } = setup();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Dodaj orientację: Zdecydowanie się zgadzam",
        }),
      );
      fireEvent.click(screen.getByRole("checkbox", { name: "Rowerzysta" }));
      fireEvent.click(screen.getByRole("button", { name: "Gotowe (3)" }));

      expect(onChange).toHaveBeenCalledWith([
        "investments",
        "green",
        "cyclist",
      ]);
      expect(screen.queryByRole("checkbox")).toBeNull();
    });

    it("closes with its cross, changing nothing", () => {
      const { onChange } = setup();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Dodaj orientację: Zdecydowanie się zgadzam",
        }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(screen.queryByRole("checkbox")).toBeNull();
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("when the plus is pressed on a phone", () => {
    it("opens the picker as a sheet", () => {
      setup({ isPhone: true });

      fireEvent.click(
        screen.getByRole("button", {
          name: "Dodaj orientację: Zdecydowanie się zgadzam",
        }),
      );

      expect(screen.getByTestId("orientation-picker-backdrop")).toBeTruthy();
    });
  });
});
