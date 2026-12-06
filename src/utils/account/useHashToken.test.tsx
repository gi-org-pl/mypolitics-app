import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { useHashToken } from "./useHashToken";

const Probe = () => <p>{useHashToken() ?? "brak"}</p>;

const renderAt = (entry: string) => {
  const router = createMemoryRouter([{ path: "/page", element: <Probe /> }], {
    initialEntries: [entry],
  });
  render(<RouterProvider router={router} />);

  return router;
};

describe("useHashToken", () => {
  describe("given an address with a token", () => {
    it("gives the token and takes the hash out of the address", async () => {
      const router = renderAt("/page#token=t-1");

      expect(screen.getByText("t-1")).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
      expect(router.state.historyAction).toBe("REPLACE");
      expect(screen.getByText("t-1")).toBeInTheDocument();
    });
  });

  describe("given an address without one", () => {
    it("gives nothing and leaves the address", () => {
      const router = renderAt("/page");

      expect(screen.getByText("brak")).toBeInTheDocument();
      expect(router.state.historyAction).toBe("POP");
    });
  });
});
