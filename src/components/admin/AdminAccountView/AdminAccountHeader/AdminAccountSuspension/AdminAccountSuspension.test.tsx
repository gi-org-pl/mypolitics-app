import { describe, expect, it } from "vitest";

import { toDateTime } from "@/utils/date/toDateTime";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountSuspension } from "./AdminAccountSuspension";

const CREATED_AT = "2026-12-05T13:03:00.000Z";

describe("<AdminAccountSuspension />", () => {
  describe("given the last suspension", () => {
    it("says since when and why", () => {
      const { container } = renderWithI18n(
        <AdminAccountSuspension
          suspension={{
            reason: "Spam w tytułach quizów.",
            createdAt: CREATED_AT,
          }}
        />,
      );

      expect(container.textContent).toBe(
        `Zawieszone od ${toDateTime(CREATED_AT, "pl")}Powód: Spam w tytułach quizów.`,
      );
      expect(container.querySelector("time")?.getAttribute("datetime")).toBe(
        CREATED_AT,
      );
    });
  });

  describe("given a suspension without a reason", () => {
    it("says only since when", () => {
      const { container } = renderWithI18n(
        <AdminAccountSuspension
          suspension={{ reason: "", createdAt: CREATED_AT }}
        />,
      );

      expect(container.textContent).not.toContain("Powód");
    });
  });
});
