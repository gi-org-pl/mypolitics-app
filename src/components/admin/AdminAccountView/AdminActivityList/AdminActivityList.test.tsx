import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccountActivityState } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminActivityList } from "./AdminActivityList";

const ready = (
  items: string[],
  totalPages = 1,
): AdminAccountActivityState<string> => ({
  kind: "ready",
  page: { items, page: 1, totalPages },
});

const setup = (state: AdminAccountActivityState<string>) => {
  const handlers = { onPageChange: vi.fn(), onRetry: vi.fn() };

  renderWithI18n(
    <AdminActivityList
      state={state}
      loadingLabel="Wczytujemy"
      emptyText="Nic tu nie ma"
      pagesLabel="Strony"
      getKey={(item) => item}
      renderItem={(item) => <span>{item}</span>}
      {...handlers}
    />,
  );

  return handlers;
};

describe("<AdminActivityList />", () => {
  describe("while a page is read", () => {
    it("shows grey rows, busy", () => {
      setup({ kind: "loading" });

      expect(
        screen.getByLabelText("Wczytujemy").getAttribute("aria-busy"),
      ).toBe("true");
    });

    it("stands still under reduced motion", () => {
      setup({ kind: "loading" });

      for (const bar of screen.getByLabelText("Wczytujemy").children) {
        expect(bar).toHaveClass("animate-pulse", "motion-reduce:animate-none");
      }
    });
  });

  describe("given a page that could not be read", () => {
    it("offers a retry", () => {
      const { onRetry } = setup({ kind: "failed" });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no items", () => {
    it("says so in one line, without pages", () => {
      setup(ready([]));

      expect(screen.getByText("Nic tu nie ma")).toBeTruthy();
      expect(screen.queryByRole("navigation")).toBeNull();
    });
  });

  describe("given items on more than one page", () => {
    it("lists them and changes the page", () => {
      const { onPageChange } = setup(ready(["pierwszy", "drugi"], 2));

      expect(
        screen
          .getAllByRole("listitem")
          .map((item) => item.textContent)
          .slice(0, 2),
      ).toEqual(["pierwszy", "drugi"]);

      fireEvent.click(screen.getByRole("button", { name: /2/ }));

      expect(onPageChange).toHaveBeenCalledWith(2);
    });
  });
});
