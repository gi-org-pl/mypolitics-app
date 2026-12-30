import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizTabs } from "./AdminQuizTabs";

const COUNTS = { "in-review": 4, approved: 24, draft: 2, closed: 3, all: 33 };

describe("<AdminQuizTabs />", () => {
  afterEach(() => vi.restoreAllMocks());

  describe("given counts", () => {
    it("shows every status with its own and marks the chosen one", () => {
      renderWithI18n(
        <AdminQuizTabs tab="approved" counts={COUNTS} onChange={vi.fn()} />,
      );

      expect(
        screen.getAllByRole("button").map(({ textContent }) => textContent),
      ).toEqual([
        "Do sprawdzenia 4",
        "Opublikowane 24",
        "Szkice 2",
        "Zamknięte 3",
        "Wszystkie 33",
      ]);
      expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(
        "Opublikowane",
      );
    });
  });

  describe("given a row wider than the screen", () => {
    it("starts with the chosen status in view", () => {
      vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockReturnValue(400);
      renderWithI18n(<AdminQuizTabs tab="all" onChange={vi.fn()} />);

      expect(screen.getByRole("group", { name: "Status" }).scrollLeft).toBe(
        368,
      );
    });
  });

  describe("when a status is pressed", () => {
    it("asks for it", () => {
      const onChange = vi.fn();
      renderWithI18n(<AdminQuizTabs tab="all" onChange={onChange} />);

      fireEvent.click(screen.getByRole("button", { name: "Zamknięte" }));

      expect(onChange).toHaveBeenCalledWith("closed");
    });
  });
});
