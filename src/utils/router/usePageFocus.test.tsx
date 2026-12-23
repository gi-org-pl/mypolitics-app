import { act, render, screen } from "@testing-library/react";
import { createMemoryRouter, Link, Outlet, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { focusElement } from "@/utils/dom/focusElement";

import { usePageFocus } from "./usePageFocus";

const Frame = () => {
  const mainRef = usePageFocus();

  return (
    <>
      <Link to="/quizzes">quizzes</Link>
      <main ref={mainRef}>
        <Outlet />
      </main>
      <div role="dialog" aria-label="dialog">
        <button type="button">in the dialog</button>
      </div>
    </>
  );
};

const renderFrame = () => {
  const router = createMemoryRouter(
    [
      {
        element: <Frame />,
        children: [
          { path: "/taking", element: <input ref={focusElement} /> },
          { path: "*", element: <p>page</p> },
        ],
      },
    ],
    { initialEntries: ["/"] },
  );
  render(<RouterProvider router={router} />);

  return router;
};

const getMain = () => screen.getByRole("main");

const followLink = async () => {
  const link = screen.getByRole("link", { name: "quizzes" });

  link.focus();
  await act(async () => link.click());
};

describe("usePageFocus()", () => {
  describe("given the first load", () => {
    it("leaves the focus alone", () => {
      renderFrame();

      expect(document.body).toHaveFocus();
      expect(getMain()).not.toHaveAttribute("tabindex");
    });
  });

  describe("when a link to another page is followed", () => {
    it("moves the focus from the link to the page, without scrolling", async () => {
      const focus = vi.spyOn(HTMLElement.prototype, "focus");
      renderFrame();

      await followLink();

      expect(getMain()).toHaveFocus();
      expect(focus).toHaveBeenLastCalledWith({ preventScroll: true });
      focus.mockRestore();
    });

    it("lets the page be focused only until the focus leaves it", async () => {
      renderFrame();
      await followLink();

      act(() => screen.getByRole("link", { name: "quizzes" }).focus());

      expect(getMain()).not.toHaveAttribute("tabindex");
    });
  });

  describe("when the browser goes back with the focus still on the page", () => {
    it("focuses the page anew", async () => {
      const onFocus = vi.fn();
      const router = renderFrame();
      await followLink();
      getMain().addEventListener("focus", onFocus);

      await act(() => router.navigate(-1));

      expect(getMain()).toHaveFocus();
      expect(getMain()).toHaveAttribute("tabindex", "-1");
      expect(onFocus).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the move does not call for it", () => {
    it.each([
      ["another query of the same page", "/?topic=climate"],
      ["a part of the same page", "/#faq"],
      ["a part of another page", "/quizzes#faq"],
    ])("leaves the focus alone: %s", async (_, address) => {
      const router = renderFrame();

      await act(() => router.navigate(address));

      expect(document.body).toHaveFocus();
    });

    it("leaves the focus alone after a redirect", async () => {
      const router = renderFrame();

      await act(() => router.navigate("/quizzes", { replace: true }));

      expect(document.body).toHaveFocus();
    });
  });

  describe("given something else has taken the focus", () => {
    it("leaves it on a field of the new page", async () => {
      const router = renderFrame();

      await act(() => router.navigate("/taking"));

      expect(screen.getByRole("textbox")).toHaveFocus();
    });

    it("leaves it in an open dialog", async () => {
      const router = renderFrame();
      const button = screen.getByRole("button", { name: "in the dialog" });
      button.focus();

      await act(() => router.navigate("/quizzes"));

      expect(button).toHaveFocus();
    });
  });
});
