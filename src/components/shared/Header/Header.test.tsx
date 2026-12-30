import { act, fireEvent, screen, within } from "@testing-library/react";
import { createRoutesStub, MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import type { AuthSession } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";
import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { stubViewTransitions } from "@/utils/vitest/stubViewTransitions";

import { Header } from "./Header";

const NAVIGATION_NAME = "Nawigacja główna";
const OPEN_MENU_NAME = "Otwórz menu nawigacji";
const CLOSE_MENU_NAME = "Zamknij menu nawigacji";

const HOME_ROUTE_ID = "routes/_index";

// The session is not known in most tests, so the account place stays empty
// and the navigation is tested on its own.
const renderHeader = (
  path: string = PATHS.home,
  session: AuthSession = { status: "unknown" },
  routeId?: string,
) =>
  renderWithSession(
    <MemoryRouter initialEntries={[path]}>
      <Header routeId={routeId} />
    </MemoryRouter>,
    createSessionValue({ session }),
  );

const getLogo = () =>
  screen.getByRole("link", { name: "Strona główna" }).querySelector("svg");

const getNavigations = () =>
  screen.getAllByRole("navigation", { name: NAVIGATION_NAME });

const openMenu = () => {
  fireEvent.click(screen.getByRole("button", { name: OPEN_MENU_NAME }));

  return getNavigations()[1];
};

describe("<Header />", () => {
  describe("given a page of the educational section", () => {
    it("shows the logo alone, linked to the home page", () => {
      renderHeader(PATHS.eduGuide);

      const link = screen.getByRole("link", { name: "Strona główna" });

      expect(link).toHaveAttribute("href", PATHS.home);
      expect(link.querySelector("img")).not.toBeInTheDocument();
    });

    it("marks Edu as the current page in the navigation", () => {
      renderHeader(PATHS.eduGuide);

      expect(
        within(getNavigations()[0]).getByRole("link", { current: "page" }),
      ).toHaveAttribute("href", PATHS.edu);
    });
  });

  describe("given a page outside it", () => {
    it("shows the logo alone, linked to the home page", () => {
      renderHeader(PATHS.quizzes);

      const link = screen.getByRole("link", { name: "Strona główna" });

      expect(link).toHaveAttribute("href", PATHS.home);
      expect(link.querySelector("img")).not.toBeInTheDocument();
    });
  });

  describe("given any page", () => {
    it("renders the banner landmark", () => {
      renderHeader();

      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("renders the logo as a link to the home page", () => {
      renderHeader();

      expect(
        screen.getByRole("link", { name: "Strona główna" }),
      ).toHaveAttribute("href", PATHS.home);
    });

    it("renders the navigation bar with Edu, data and quizzes in that order", () => {
      renderHeader();

      const [bar] = getNavigations();

      expect(
        within(bar)
          .getAllByRole("link")
          .map((link) => link.textContent),
      ).toEqual(["Edu", "Dane", "Quizy"]);
    });

    it("renders the menu button collapsed, with the menu closed", () => {
      renderHeader();

      expect(
        screen.getByRole("button", { name: OPEN_MENU_NAME, expanded: false }),
      ).toBeInTheDocument();
      expect(getNavigations()).toHaveLength(1);
    });

    it("draws the menu button's icon as a mask", () => {
      renderHeader();

      const icon = screen
        .getByRole("button", { name: OPEN_MENU_NAME })
        .querySelector("span");

      expect(icon?.style.maskImage).toMatch(/^url\(".+"\)$/);
    });

    it("draws the menu button's icon in the shared way that survives forced colours", () => {
      renderHeader();

      expect(
        screen
          .getByRole("button", { name: OPEN_MENU_NAME })
          .querySelector("span"),
      ).toHaveClass(...BUTTON_ICON_MASK_CLASS_NAME.split(" "));
    });

    it("leaves the menu button the hover of the shared one", () => {
      renderHeader();

      expect(
        screen.getByRole("button", { name: OPEN_MENU_NAME }),
      ).not.toHaveClass("hover:bg-transparent");
    });

    it("shows keyboard focus on the logo link and the menu button as the shared outline", () => {
      renderHeader();

      for (const control of [
        screen.getByRole("link", { name: "Strona główna" }),
        screen.getByRole("button", { name: OPEN_MENU_NAME }),
      ]) {
        expect(control).toHaveClass(...FOCUS_CLASS_NAME.split(" "));
      }
    });
  });

  describe("given the page a navigation link leads to", () => {
    it("marks that link as the current page", () => {
      renderHeader(PATHS.quizzes);

      expect(
        screen.getByRole("link", { name: "Quizy", current: "page" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the menu button is clicked", () => {
    it("opens the menu with the same links in the same order as the bar", () => {
      renderHeader();

      const menu = openMenu();

      expect(
        within(menu)
          .getAllByRole("link")
          .map((link) => link.textContent),
      ).toEqual(["Edu", "Dane", "Quizy"]);
    });

    it("marks the button as expanded and offers to close the menu", () => {
      renderHeader();

      openMenu();

      expect(
        screen.getByRole("button", { name: CLOSE_MENU_NAME, expanded: true }),
      ).toBeInTheDocument();
    });

    it("points the button at the menu it controls", () => {
      renderHeader();

      const menu = openMenu();

      expect(
        screen.getByRole("button", { name: CLOSE_MENU_NAME }),
      ).toHaveAttribute("aria-controls", menu.id);
    });
  });

  describe("when the menu button is clicked again", () => {
    it("closes the menu", () => {
      renderHeader();

      openMenu();
      fireEvent.click(screen.getByRole("button", { name: CLOSE_MENU_NAME }));

      expect(getNavigations()).toHaveLength(1);
      expect(
        screen.getByRole("button", { name: OPEN_MENU_NAME, expanded: false }),
      ).toBeInTheDocument();
    });
  });

  describe("when a link of the open menu is clicked", () => {
    it("closes the menu", () => {
      renderHeader();

      const menu = openMenu();
      fireEvent.click(within(menu).getByRole("link", { name: "Quizy" }));

      expect(getNavigations()).toHaveLength(1);
    });
  });

  describe("when the user presses outside the open menu", () => {
    it("closes the menu", () => {
      renderHeader();

      openMenu();
      fireEvent.mouseDown(document.body);

      expect(getNavigations()).toHaveLength(1);
    });
  });

  describe("when Escape is pressed in the open menu", () => {
    it("closes the menu and gives the focus back to its button", () => {
      renderHeader();
      const link = within(openMenu()).getAllByRole("link")[0];
      link.focus();

      fireEvent.keyDown(link, { key: "Escape" });

      expect(getNavigations()).toHaveLength(1);
      expect(
        screen.getByRole("button", { name: OPEN_MENU_NAME }),
      ).toHaveFocus();
    });
  });

  describe("when the user presses inside the open menu", () => {
    it("keeps the menu open", () => {
      renderHeader();

      const menu = openMenu();
      fireEvent.mouseDown(menu);

      expect(getNavigations()).toHaveLength(2);
    });
  });

  describe("given a signed-out visitor", () => {
    it("offers to sign in after the navigation of the bar and of the menu", () => {
      renderHeader(PATHS.home, { status: "signed-out" });

      expect(
        within(screen.getByRole("banner")).getByRole("link", {
          name: "Zaloguj się",
        }),
      ).toBeInTheDocument();

      const menu = openMenu();

      expect(
        within(menu).getByRole("link", { name: "Zaloguj się" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a signed-in person", () => {
    it("shows the account in the bar and in the menu", () => {
      renderHeader(PATHS.home, {
        status: "signed-in",
        account: createAuthAccount(),
      });

      expect(
        screen.getByRole("button", { name: "Ala Nowak" }),
      ).toBeInTheDocument();

      const menu = openMenu();

      expect(
        within(menu).getByRole("button", { name: "Wyloguj się" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the logo", () => {
    beforeEach(() => {
      sessionStorage.clear();
      vi.useFakeTimers({
        toFake: [
          "requestAnimationFrame",
          "cancelAnimationFrame",
          "performance",
        ],
      });
      stubReducedMotion(false);
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllGlobals();
    });

    const playFrames = () => {
      act(() => {
        vi.advanceTimersByTime(500);
      });
    };

    it("draws it inside the link, hidden from assistive technology", () => {
      renderHeader(PATHS.home, undefined, HOME_ROUTE_ID);

      expect(getLogo()).toHaveAttribute("aria-hidden", "true");
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("plays the animation on the first visit of the view", () => {
      renderHeader(PATHS.home, undefined, HOME_ROUTE_ID);
      playFrames();

      expect(getLogo()).toHaveAttribute("data-playing", "true");
    });

    it("rests on a later visit of the view in the session", () => {
      renderHeader(PATHS.home, undefined, HOME_ROUTE_ID).unmount();
      renderHeader(PATHS.home, undefined, HOME_ROUTE_ID);
      playFrames();

      expect(getLogo()).not.toHaveAttribute("data-playing");
    });

    it("rests when it does not know the view", () => {
      renderHeader(PATHS.home);
      playFrames();

      expect(getLogo()).not.toHaveAttribute("data-playing");
    });

    const getLink = () => screen.getByRole("link", { name: "Strona główna" });

    const playToTheEnd = () => {
      act(() => {
        vi.advanceTimersByTime(3000);
      });
    };

    it("plays again when the pointer enters it, once per entry", () => {
      renderHeader(PATHS.home, undefined, HOME_ROUTE_ID).unmount();
      renderHeader(PATHS.home, undefined, HOME_ROUTE_ID);
      playFrames();
      expect(getLogo()).not.toHaveAttribute("data-playing");

      fireEvent.pointerEnter(getLink());
      playFrames();
      expect(getLogo()).toHaveAttribute("data-playing", "true");

      playToTheEnd();
      expect(getLogo()).not.toHaveAttribute("data-playing");
    });

    it("plays again when the focus reaches it", () => {
      renderHeader(PATHS.home);

      fireEvent.focus(getLink());
      playFrames();

      expect(getLogo()).toHaveAttribute("data-playing", "true");
    });

    it("does not move on entry for a person who asked for reduced motion", () => {
      stubReducedMotion(true);
      renderHeader(PATHS.home);

      fireEvent.pointerEnter(getLink());
      playFrames();

      expect(getLogo()).not.toHaveAttribute("data-playing");
    });
  });

  describe("while a view gives way to another", () => {
    it("is captured on its own, so it stays put", () => {
      const PageTransition = createPageTransitionWrapper("/", "/quizzes");

      renderWithSession(
        <MemoryRouter>
          <PageTransition>
            <Header />
          </PageTransition>
        </MemoryRouter>,
      );

      expect(screen.getByRole("banner").style.viewTransitionName).toBe(
        "site-header",
      );
    });
  });

  describe("when no view gives way to another", () => {
    it("has no transition name", () => {
      renderHeader();

      expect(screen.getByRole("banner").style.viewTransitionName).toBe("");
    });
  });

  describe("when the logo is followed", () => {
    let restore = () => undefined as void;

    afterEach(() => {
      restore();
      vi.unstubAllGlobals();
    });

    it.each([
      [false, 1],
      [true, 0],
    ])(
      "with reduced motion %s, opens the home page with %i view transitions",
      async (isReduced, count) => {
        stubReducedMotion(isReduced);
        const transitions = stubViewTransitions();
        const Stub = createRoutesStub([
          { path: "/quizzes", Component: () => <Header /> },
          { path: "/", Component: () => <p>Home</p> },
        ]);

        restore = transitions.restore;
        renderWithSession(<Stub initialEntries={["/quizzes"]} />);
        fireEvent.click(screen.getByRole("link", { name: "Strona główna" }));

        expect(await screen.findByText("Home")).toBeInTheDocument();
        expect(transitions.start).toHaveBeenCalledTimes(count);
      },
    );
  });
});
