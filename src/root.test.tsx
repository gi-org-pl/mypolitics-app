import { readFileSync } from "node:fs";
import path from "node:path";

import { i18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LANGUAGE } from "./constants/common";
import { FONT_PRELOAD_LINKS } from "./constants/fonts";
import { MOTION_ATTRIBUTE, MOTION_SCRIPT } from "./constants/motion";
import { PATHS } from "./constants/paths";
import { VIEW_VISIT_STORAGE_KEY_PREFIX } from "./constants/storage";
import NotFound from "./pages/$";
import App, {
  ErrorBoundary,
  HydrateFallback,
  Layout,
  links,
  meta,
} from "./root";
import { withParentMeta } from "./utils/document/withParentMeta";
import { reserveScrollRoom } from "./utils/scroll/reserveScrollRoom";
import { stubReducedMotion } from "./utils/vitest/stubReducedMotion";

// The session is not what these tests are about: a client that never answers
// keeps it unknown, so no update arrives after a test has finished.
vi.mock("@/services/auth/client/authClient", async () => {
  const { createFakeAuthClient } = await import(
    "@/utils/vitest/auth/createFakeAuthClient"
  );

  return {
    authClient: createFakeAuthClient({
      getSession: () => new Promise(() => undefined),
    }),
  };
});

// The title of the root route: the head of the empty shell of the app, which
// names the quiz of a result.
const SHELL_TITLE = "Mój wynik w quizie myPolitics";

const ROUTE_CONTENT = "Treść strony";
const NEXT_ROUTE_CONTENT = "Treść następnej strony";

const RouteContent = () => <p>{ROUTE_CONTENT}</p>;

const NextRouteContent = () => <p>{NEXT_ROUTE_CONTENT}</p>;

// The way React Router nests the exports of the root route.
const Root = () => (
  <Layout>
    <App />
  </Layout>
);

// Every test renders into the document itself, as the app does. React attaches
// its event listeners to `document` only when no other root was created in it
// before, so no test of this file may render into a plain container.
const renderRoot = () => {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: Root,
      meta,
      children: [
        { index: true, Component: RouteContent },
        {
          path: PATHS.terms,
          Component: NextRouteContent,
          meta: ({ matches }) =>
            withParentMeta(matches, [{ name: "robots", content: "noindex" }]),
        },
      ],
    },
  ]);

  render(<Stub initialEntries={["/"]} />, { container: document });
};

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("root App", () => {
  describe("given any route", () => {
    it("renders the header", () => {
      renderRoot();

      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("renders the footer", () => {
      renderRoot();

      expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });

    it("renders the route content inside main", () => {
      renderRoot();

      expect(
        within(screen.getByRole("main")).getByText(ROUTE_CONTENT),
      ).toBeInTheDocument();
    });

    it("renders header, main and footer in that order", () => {
      renderRoot();

      const header = screen.getByRole("banner");
      const main = screen.getByRole("main");
      const footer = screen.getByRole("contentinfo");

      expect(header.compareDocumentPosition(main)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
      expect(main.compareDocumentPosition(footer)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });

    it("renders nothing of its own inside main besides the route content", () => {
      renderRoot();

      expect(screen.getByRole("main")).toHaveTextContent(
        new RegExp(`^${ROUTE_CONTENT}$`),
      );
    });
  });

  describe("when the user follows a link to another page", () => {
    it("moves the focus to main, which shows no outline", async () => {
      renderRoot();
      const link = within(screen.getByRole("contentinfo")).getByRole("link", {
        name: "Regulamin",
      });
      link.focus();

      fireEvent.click(link);

      expect(await screen.findByText(NEXT_ROUTE_CONTENT)).toBeInTheDocument();
      expect(screen.getByRole("main")).toHaveFocus();
      expect(screen.getByRole("main")).toHaveClass("outline-none");
    });
  });

  describe("given the route on screen", () => {
    it("hands it to the header, which notes the visit of its view", () => {
      sessionStorage.clear();
      renderRoot();

      expect(
        Object.keys(sessionStorage).filter((key) =>
          key.startsWith(VIEW_VISIT_STORAGE_KEY_PREFIX),
        ),
      ).toHaveLength(1);
    });
  });

  describe("given the view on screen", () => {
    afterEach(() => {
      vi.unstubAllGlobals();
      document.documentElement.removeAttribute("data-page-transition");
    });

    it("tells the stylesheet how it came, for the view transitions", () => {
      stubReducedMotion(false);
      renderRoot();

      expect(document.documentElement).toHaveAttribute(
        "data-page-transition",
        "forward",
      );
    });
  });

  describe("given a person whose browser asks for less movement", () => {
    afterEach(() => {
      vi.unstubAllGlobals();
      document.documentElement.removeAttribute(MOTION_ATTRIBUTE);
    });

    it("tells the stylesheet that nothing may move", () => {
      stubReducedMotion(true);
      renderRoot();

      expect(document.documentElement).toHaveAttribute(MOTION_ATTRIBUTE, "off");
    });

    it("says so before the stylesheet and the app load", () => {
      renderRoot();

      const script = document.head.querySelector("script");

      expect(script?.textContent).toBe(MOTION_SCRIPT);
      expect(script).not.toHaveAttribute("src");
    });
  });

  describe("when the user follows a link to another page", () => {
    it("replaces the route content and keeps the shell", async () => {
      renderRoot();

      fireEvent.click(screen.getByRole("link", { name: "Regulamin" }));

      expect(
        await within(screen.getByRole("main")).findByText(NEXT_ROUTE_CONTENT),
      ).toBeVisible();
      expect(screen.queryByText(ROUTE_CONTENT)).not.toBeInTheDocument();
      expect(screen.getByRole("banner")).toBeInTheDocument();
      expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });

    it("lets go of the room a fold kept below the page before", async () => {
      renderRoot();
      reserveScrollRoom();

      fireEvent.click(screen.getByRole("link", { name: "Regulamin" }));

      expect(await screen.findByText(NEXT_ROUTE_CONTENT)).toBeVisible();
      expect(document.documentElement.style.minHeight).toBe("");
    });
  });
});

describe("root Layout", () => {
  describe("given any content", () => {
    it("renders the content in the body of the document", () => {
      renderRoot();

      expect(within(document.body).getByText(ROUTE_CONTENT)).toBeVisible();
    });

    it("declares the language of the app", () => {
      renderRoot();

      expect(document.documentElement).toHaveAttribute("lang", "pl");
    });

    it("sets the viewport to the width of the device", () => {
      renderRoot();

      expect(
        document.head.querySelector('meta[name="viewport"]'),
      ).toHaveAttribute("content", "width=device-width, initial-scale=1");
    });

    it("gives a route with no head of its own the head of the empty shell, once", () => {
      renderRoot();

      expect(document.title).toBe(SHELL_TITLE);
      expect(document.head.querySelectorAll("title")).toHaveLength(1);
      expect(
        document.head.querySelectorAll('meta[property="og:title"]'),
      ).toHaveLength(1);
      expect(
        document.head.querySelector('meta[property="og:title"]'),
      ).toHaveAttribute("content", SHELL_TITLE);
    });

    it("links the favicon as an SVG and as an icon file with three sizes", () => {
      renderRoot();

      expect(
        document.head.querySelector('link[rel="icon"][type="image/svg+xml"]'),
      ).toHaveAttribute("href", "/favicon.svg");
      expect(
        document.head.querySelector('link[rel="icon"][type="image/x-icon"]'),
      ).toHaveAttribute("sizes", "16x16 32x32 48x48");
    });

    it("links the touch icon and the web manifest", () => {
      renderRoot();

      expect(
        document.head.querySelector('link[rel="apple-touch-icon"]'),
      ).toHaveAttribute("href", "/apple-touch-icon.png");
      expect(
        document.head.querySelector('link[rel="manifest"]'),
      ).toHaveAttribute("href", "/site.webmanifest");
    });

    it("gives link previews the share image by its absolute address and size", () => {
      renderRoot();

      const content = (selector: string) =>
        document.head.querySelector(selector)?.getAttribute("content");

      expect(content('meta[property="og:image"]')).toBe(
        "https://mypolitics.pl/og-image.png",
      );
      expect(content('meta[property="og:image:width"]')).toBe("1200");
      expect(content('meta[property="og:image:height"]')).toBe("630");
      expect(content('meta[property="og:image:alt"]')).toBe("Logo myPolitics");
      expect(content('meta[property="og:site_name"]')).toBe("myPolitics");
    });

    it("asks for the large image card where links are shared on X", () => {
      renderRoot();

      expect(
        document.head.querySelector('meta[name="twitter:card"]'),
      ).toHaveAttribute("content", "summary_large_image");
      expect(
        document.head.querySelector('meta[name="twitter:image"]'),
      ).toHaveAttribute("content", "https://mypolitics.pl/og-image.png");
    });

    it("lets search engines index a route that says nothing, as a result", () => {
      renderRoot();

      expect(
        document.head.querySelectorAll('meta[name="robots"]'),
      ).toHaveLength(1);
      expect(
        document.head.querySelector('meta[name="robots"]'),
      ).toHaveAttribute("content", "index, follow");
    });
  });

  describe("given a route that asks not to be indexed", () => {
    it("puts that into the head of the document, and keeps the title", async () => {
      renderRoot();

      fireEvent.click(screen.getByRole("link", { name: "Regulamin" }));

      expect(await screen.findByText(NEXT_ROUTE_CONTENT)).toBeVisible();
      expect(
        document.head.querySelector('meta[name="robots"]'),
      ).toHaveAttribute("content", "noindex");
      expect(document.title).toBe(SHELL_TITLE);
    });
  });

  describe("when the user follows a link to another page", () => {
    it("starts the new page at the top", async () => {
      renderRoot();
      vi.mocked(window.scrollTo).mockClear();

      fireEvent.click(screen.getByRole("link", { name: "Regulamin" }));

      expect(await screen.findByText(NEXT_ROUTE_CONTENT)).toBeVisible();
      expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    });
  });
});

describe("root ErrorBoundary", () => {
  const ERROR_MESSAGE = "Failed to fetch dynamically imported module";

  const BrokenContent = () => {
    throw new TypeError(ERROR_MESSAGE);
  };

  const RootError = () => (
    <Layout>
      <ErrorBoundary />
    </Layout>
  );

  const renderAt = (address: string, RootComponent = Root) => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: RootComponent,
        ErrorBoundary: RootError,
        meta,
        children: [
          { index: true, Component: RouteContent },
          { path: "broken", Component: BrokenContent },
          {
            path: "loader-fails",
            Component: RouteContent,
            loader: () => Promise.reject(new TypeError(ERROR_MESSAGE)),
          },
          { path: "*", Component: NotFound },
        ],
      },
    ]);

    render(<Stub initialEntries={[address]} />, { container: document });
  };

  const expectErrorScreen = async () => {
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Coś poszło nie tak",
    );
    expect(screen.getByRole("link", { name: "Strona główna" })).toHaveAttribute(
      "href",
      PATHS.home,
    );
    expect(document.body).not.toHaveTextContent(ERROR_MESSAGE);
    expect(document.body.querySelector("pre")).toBeNull();
  };

  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  describe("given a page that fails to draw", () => {
    it("shows the error screen in place of the app, and nothing of the error", async () => {
      renderAt("/broken");

      await expectErrorScreen();
      expect(screen.queryByRole("banner")).not.toBeInTheDocument();
      expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();
    });
  });

  describe("given a page whose loader fails", () => {
    it("shows the error screen and logs the error", async () => {
      renderAt("/loader-fails");

      await expectErrorScreen();
      expect(console.error).toHaveBeenCalledWith(new TypeError(ERROR_MESSAGE));
    });
  });

  describe("given a shell that fails to draw", () => {
    it("shows the error screen, which needs nothing of the shell", async () => {
      renderAt("/", BrokenContent);

      await expectErrorScreen();
    });
  });

  describe("when the retry button is pressed", () => {
    it("loads the document again", async () => {
      const reload = vi.fn();
      renderAt("/broken");
      await screen.findByRole("alert");

      vi.stubGlobal("location", { reload });
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));
      vi.unstubAllGlobals();

      expect(reload).toHaveBeenCalledOnce();
    });
  });

  describe("given an address the app has no page for", () => {
    it("leaves it to the 404 page, inside the shell", async () => {
      renderAt("/no-such-page");

      expect(
        await screen.findByRole("heading", { name: /To jest błąd 404/ }),
      ).toBeVisible();
      expect(screen.getByRole("banner")).toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });
});

describe("root HydrateFallback", () => {
  describe("while the scripts of the app are loading", () => {
    it("renders nothing", () => {
      expect(HydrateFallback()).toBeNull();
    });
  });
});

describe("links of the root route", () => {
  it("preloads the fonts of the first screen", () => {
    expect(links()).toEqual(FONT_PRELOAD_LINKS);
  });
});

describe("the catalogue of the root route", () => {
  it("activates the language of the app, with its own texts", () => {
    expect(i18n.locale).toBe(DEFAULT_LANGUAGE);
    expect(i18n._(msg`Rozpocznij quiz`)).toBe("Rozpocznij quiz");
  });

  // The compiled catalogue of a language holds the messages of the whole app
  // (the `.po` files of all units merged), so only the
  // one of the app's language may go into the shell (#295, the JavaScript
  // budget); another is loaded when it is chosen.
  it("puts no other language's catalogue into the shell", () => {
    const source = readFileSync(
      path.join(process.cwd(), "src/root.tsx"),
      "utf8",
    );
    const catalogues = [
      ...source.matchAll(/^import .* from "\.\/locales\/(\w+)\/messages";$/gm),
    ].map(([, locale]) => locale);

    expect(catalogues).toEqual([DEFAULT_LANGUAGE]);
  });
});
