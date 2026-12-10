import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountSignIns } from "./AdminAccountSignIns";

const handlers = { onPageChange: vi.fn(), onRetry: vi.fn() };

describe("<AdminAccountSignIns />", () => {
  describe("given sign-ins, one by a way the app does not know", () => {
    it("shows each with its way and its moment", () => {
      renderWithI18n(
        <AdminAccountSignIns
          state={{
            kind: "ready",
            page: {
              items: [
                { method: "google", signedInAt: "2026-12-05T13:03:00.000Z" },
                { method: undefined, signedInAt: "2026-12-04T09:41:00.000Z" },
              ],
              page: 1,
              totalPages: 1,
            },
          }}
          {...handlers}
        />,
      );

      const rows = screen.getAllByRole("listitem");

      expect(rows).toHaveLength(2);
      expect(rows[0].textContent).toContain("Google");
      expect(rows[1].textContent).toContain("Inny sposób");
      expect(rows[0].querySelector("time")?.getAttribute("datetime")).toBe(
        "2026-12-05T13:03:00.000Z",
      );
    });
  });

  describe("given none", () => {
    it("says that none are recorded", () => {
      renderWithI18n(
        <AdminAccountSignIns
          state={{ kind: "ready", page: { items: [], page: 1, totalPages: 0 } }}
          {...handlers}
        />,
      );

      expect(screen.getByText("Brak zapisanych logowań")).toBeTruthy();
    });
  });
});
