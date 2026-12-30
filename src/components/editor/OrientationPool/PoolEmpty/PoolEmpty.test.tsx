import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PoolEmpty } from "./PoolEmpty";

describe("<PoolEmpty />", () => {
  describe("given a quiz with no orientation", () => {
    it("says what orientations are and opens the form for the first one", () => {
      const onCreate = vi.fn();

      renderWithI18n(<PoolEmpty onCreate={onCreate} />);
      fireEvent.click(screen.getByRole("button", { name: "Dodaj orientację" }));

      expect(screen.getByText("Brak orientacji")).toBeVisible();
      expect(screen.getByText(/możliwe wyniki quizu/)).toBeVisible();
      expect(onCreate).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz that is only read", () => {
    it("says that it has none, with nothing to add", () => {
      renderWithI18n(<PoolEmpty />);

      expect(screen.getByText("Brak orientacji")).toBeVisible();
      expect(screen.queryByText(/możliwe wyniki quizu/)).toBeNull();
      expect(screen.queryByRole("button")).toBeNull();
    });
  });
});
