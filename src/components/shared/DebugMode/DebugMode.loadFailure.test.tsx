import { screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DebugMode } from "./DebugMode";

// The chunk of the badge cannot be downloaded. A module of its own, as `lazy`
// keeps what it loaded.
vi.mock("./DebugMode.constants", async () => {
  const { lazy } = await import("react");

  return {
    LazyDebugBadge: lazy(() =>
      Promise.reject(new TypeError("Failed to fetch")),
    ),
  };
});

describe("<DebugMode />", () => {
  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  describe("given the badge cannot be downloaded", () => {
    it("shows nothing and keeps the page", async () => {
      const logError = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);

      renderWithI18n(
        <MemoryRouter initialEntries={["/?debug"]}>
          <p>Strona</p>
          <DebugMode />
        </MemoryRouter>,
      );

      await waitFor(() =>
        expect(logError.mock.calls.flat()).toContainEqual(
          new TypeError("Failed to fetch"),
        ),
      );

      expect(screen.getByText("Strona")).toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });
});
