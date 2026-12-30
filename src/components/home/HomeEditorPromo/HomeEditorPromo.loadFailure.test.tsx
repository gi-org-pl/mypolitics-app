import { screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeEditorPromo } from "./HomeEditorPromo";

// The chunk of the examples cannot be downloaded. A module of its own, as
// `lazy` keeps what it loaded.
vi.mock("./HomeEditorPromo.constants", async (importOriginal) => {
  const { lazy } = await import("react");

  return {
    ...(await importOriginal<object>()),
    LazyHomeEditorExamples: lazy(() =>
      Promise.reject(new TypeError("Failed to fetch")),
    ),
  };
});

describe("<HomeEditorPromo />", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("given the examples cannot be downloaded", () => {
    it("keeps the section with its tabs and its link, and the card empty", async () => {
      const logError = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);
      vi.stubGlobal(
        "IntersectionObserver",
        class {
          constructor(callback: (entries: object[]) => void) {
            queueMicrotask(() => callback([{ isIntersecting: true }]));
          }

          observe() {}

          disconnect() {}
        },
      );

      renderWithI18n(
        <MemoryRouter>
          <HomeEditorPromo to="/create" />
        </MemoryRouter>,
      );

      await waitFor(() =>
        expect(logError.mock.calls.flat()).toContainEqual(
          new TypeError("Failed to fetch"),
        ),
      );

      expect(
        screen.getByRole("link", { name: "Zobacz, jak to działa" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("tab")).toHaveLength(4);
      expect(screen.getByRole("tabpanel")).toBeEmptyDOMElement();
    });
  });
});
