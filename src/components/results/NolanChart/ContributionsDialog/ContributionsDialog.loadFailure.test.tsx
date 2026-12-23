import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RESULT_CONTRIBUTIONS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ContributionsDialog } from "./ContributionsDialog";

// The scene cannot be drawn. A file of its own, as `lazy` keeps what it
// loaded.
vi.mock("@/components/results/ContributionsScene/ContributionsScene", () => ({
  ContributionsScene: () => {
    throw new Error("broken");
  },
}));

describe("<ContributionsDialog />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given the scene fails", () => {
    it("tells the moves of the categories in words, in a narrow dialog", async () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);

      renderWithI18n(
        <ContributionsDialog
          contributions={RESULT_CONTRIBUTIONS}
          horizontalName="gospodarczo"
          verticalName="światopoglądowo"
          position={null}
          isOpen
          onClose={() => undefined}
        />,
      );

      const words = screen.getByText(/^1\. Światopogląd/);

      await vi.waitFor(() => expect(words).toBeVisible());
      expect(screen.getByRole("dialog")).not.toHaveClass("md:w-208");
    });
  });
});
