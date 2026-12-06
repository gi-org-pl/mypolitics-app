import { act, render, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import {
  createMemoryRouter,
  createStaticHandler,
  createStaticRouter,
  RouterProvider,
  StaticRouterProvider,
} from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useHashToken } from "./useHashToken";

const Probe = () => {
  const { isRead, token } = useHashToken();

  return <p>{isRead ? (token ?? "brak") : "czytam"}</p>;
};

const renderAt = (entry: string) => {
  const router = createMemoryRouter([{ path: "/page", element: <Probe /> }], {
    initialEntries: [entry],
  });
  render(<RouterProvider router={router} />);

  return router;
};

describe("useHashToken", () => {
  describe("given an address with a token", () => {
    it("gives the token after the page mounts and takes the hash out of the address", async () => {
      const router = renderAt("/page#token=t-1");

      expect(await screen.findByText("t-1")).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
      expect(router.state.historyAction).toBe("REPLACE");
      expect(screen.getByText("t-1")).toBeInTheDocument();
    });
  });

  describe("given an address without one", () => {
    it("gives nothing and leaves the address", async () => {
      const router = renderAt("/page");

      expect(await screen.findByText("brak")).toBeInTheDocument();
      expect(router.state.historyAction).toBe("POP");
    });
  });

  describe("given a link opened while the page is open", () => {
    it("reads the new token and takes it out of the address", async () => {
      const router = renderAt("/page");
      expect(await screen.findByText("brak")).toBeInTheDocument();

      await act(() => router.navigate("/page#token=t-2"));

      expect(await screen.findByText("t-2")).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
    });

    it("keeps the token it has when the new hash holds none", async () => {
      const router = renderAt("/page#token=t-1");
      expect(await screen.findByText("t-1")).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));

      await act(() => router.navigate("/page#section"));

      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
      expect(screen.getByText("t-1")).toBeInTheDocument();
    });
  });

  describe("given the page is prerendered and opened with a token", () => {
    afterEach(() => {
      vi.restoreAllMocks();
      document.body.innerHTML = "";
    });

    it("hydrates the server's HTML without a mismatch, then reads the token", async () => {
      const routes = [{ path: "/page", element: <Probe /> }];
      const { query, dataRoutes } = createStaticHandler(routes);
      const context = await query(new Request("https://mypolitics.test/page"));
      if (context instanceof Response) throw new Error("unexpected redirect");
      const container = document.createElement("div");
      container.innerHTML = renderToString(
        <StaticRouterProvider
          router={createStaticRouter(dataRoutes, context)}
          context={context}
          hydrate={false}
        />,
      );
      document.body.append(container);
      expect(container).toHaveTextContent("czytam");
      const errors = vi.spyOn(console, "error").mockImplementation(() => {});
      const recoverable = vi.fn();

      await act(async () => {
        hydrateRoot(
          container,
          <RouterProvider
            router={createMemoryRouter(routes, {
              initialEntries: ["/page#token=t-1"],
            })}
          />,
          { onRecoverableError: recoverable },
        );
      });

      expect(await screen.findByText("t-1")).toBeInTheDocument();
      expect(recoverable).not.toHaveBeenCalled();
      expect(errors).not.toHaveBeenCalled();
    });
  });
});
