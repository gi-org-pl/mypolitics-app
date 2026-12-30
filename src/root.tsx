import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { type ReactNode, useEffect } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useMatches,
  useRouteError,
} from "react-router";
import { TermsUpdateGate } from "./components/account/TermsUpdateGate/TermsUpdateGate";
import { AnalyticsLoader } from "./components/consent/AnalyticsLoader/AnalyticsLoader";
import { ConsentDialog } from "./components/consent/ConsentDialog/ConsentDialog";
import { ConsentProvider } from "./components/consent/ConsentProvider/ConsentProvider";
import { AppError } from "./components/shared/AppError/AppError";
import { AuthDialogProvider } from "./components/shared/AuthDialogProvider/AuthDialogProvider";
import { AuthSessionProvider } from "./components/shared/AuthSessionProvider/AuthSessionProvider";
import { DebugMode } from "./components/shared/DebugMode/DebugMode";
import { Footer } from "./components/shared/Footer/Footer";
import { GlossaryProvider } from "./components/shared/GlossaryProvider/GlossaryProvider";
import { Header } from "./components/shared/Header/Header";
import { DEFAULT_LANGUAGE } from "./constants/common";
import { SITE_NAME } from "./constants/document";
import { FONT_PRELOAD_LINKS } from "./constants/fonts";
import { PAGE_FRAME_CLASS_NAME } from "./constants/layout";
import { MOTION_SCRIPT } from "./constants/motion";
import { messages as plMessages } from "./locales/pl/messages";
import { getSiteMeta } from "./utils/document/getSiteMeta";
import { useMotionAttribute } from "./utils/motion/useMotionAttribute";
import { usePageTransitionMark } from "./utils/page-transition/usePageTransitionMark";
import { listenForStaleChunks } from "./utils/router/listenForStaleChunks";
import { useOnNavigation } from "./utils/router/useOnNavigation";
import { usePageFocus } from "./utils/router/usePageFocus";
import { releaseScrollRoom } from "./utils/scroll/reserveScrollRoom";

import "./index.css";

// Only the catalogue of the language the app is in goes into the shell: it is
// imported here, so the prerendered pages and the first paint have their text
// with no wait and nothing changes on hydration. The app is in Polish only
// for now. The compiled catalogue of a language holds the messages of the
// whole app - the `.po` files of all units merged (lingui.config.js), the
// English one about 14 KB gzip - so a language added to the app is
// loaded when it is chosen - `await import(`./locales/${locale}/messages`)`,
// then `i18n.loadAndActivate` - and never put into the shell next to this.
i18n.load(DEFAULT_LANGUAGE, plMessages);
i18n.activate(DEFAULT_LANGUAGE);

// A page opened before a deployment of the site asks for chunks of the build
// that deployment replaced, and they are gone: a lazy import that fails to
// load reloads the page into the live build, once per build.
listenForStaleChunks();

// The fonts of the first screen, fetched at once (`FONT_PRELOAD_LINKS`).
export const links = () => FONT_PRELOAD_LINKS;
// The title of the document and of its link preview: the name of the site,
// until a page gives its own through its `meta`.
export const meta = getSiteMeta;

/**
 * The HTML document. React Router renders this export around the app and
 * around its loading fallback, so the built `index.html` already links the
 * stylesheet and sets the viewport before any script runs. The icons, the
 * manifest and the name of the site in link previews are there for the same
 * reason: the browser and the crawlers read them from that file, and they are
 * the same on every page. The icon files live in `public/`; the SVG favicon
 * is the myPolitics logomark as the brand book ships it, and the raster files
 * are rendered from it. Every tag a page may change - the title, the
 * description, the canonical address, the preview's texts and image, the
 * robots tag - comes from the `meta` of the routes (`getSiteMeta` for the
 * root) and is put into the head here.
 *
 * The inline script marks the root element with the state of movement before
 * the first paint (`MOTION_SCRIPT`). The prerender cannot know that state, so
 * React is told not to compare the attributes of that element.
 */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={DEFAULT_LANGUAGE} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <link
          rel="icon"
          href="/favicon.ico"
          sizes="16x16 32x32 48x48"
          type="image/x-icon"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta property="og:site_name" content={SITE_NAME} />
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/**
 * What the built `index.html` shows until the scripts have loaded: nothing,
 * instead of React Router's default developer message.
 */
export function HydrateFallback() {
  return null;
}

// What is shown when the app cannot be: an error of rendering nothing closer
// has caught, a lazy part that did not load, or a loader that failed. (When
// the module of a route does not load, React Router reloads the page.) It
// stands without the providers, the header and the footer, because any of
// them may be what failed. The error itself is only logged; React Router does
// not log that of a loader.
export function ErrorBoundary() {
  const error = useRouteError();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <I18nProvider i18n={i18n}>
      <AppError onRetry={() => location.reload()} />
    </I18nProvider>
  );
}

export default function App() {
  // The deepest route that matches is the view on screen.
  const routeId = useMatches().at(-1)?.id;

  // Whether anything may move, for the stylesheet.
  useMotionAttribute();

  // How the view came, for the stylesheet's view transitions.
  usePageTransitionMark();

  // The room kept below a page after something on it folded belongs to that
  // page only: a shorter page opened next would otherwise end in empty space
  // until the visitor scrolls.
  useOnNavigation(releaseScrollRoom);

  // Another page takes the focus, so a screen reader says that it came.
  const mainRef = usePageFocus();

  return (
    <I18nProvider i18n={i18n}>
      <ConsentProvider>
        <AnalyticsLoader />
        <AuthSessionProvider>
          <AuthDialogProvider>
            <GlossaryProvider>
              <div className={PAGE_FRAME_CLASS_NAME}>
                <Header routeId={routeId} />
                <main
                  ref={mainRef}
                  className="flex-1 outline-none has-[>[data-fills-main]]:flex has-[>[data-fills-main]]:flex-col"
                >
                  <Outlet />
                </main>
                <Footer />
                <DebugMode />
              </div>
            </GlossaryProvider>
            <ConsentDialog />
            <TermsUpdateGate />
          </AuthDialogProvider>
        </AuthSessionProvider>
      </ConsentProvider>
    </I18nProvider>
  );
}
