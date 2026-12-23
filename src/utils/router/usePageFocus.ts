import { useEffect, useRef } from "react";
import { NavigationType, useLocation, useNavigationType } from "react-router";

// The focus after a move to another page, for screen readers and the
// keyboard: without it the focus stays on the link that was followed, or falls
// to the top of the document, and nothing says that the page changed. Returns
// the ref of the page's <main>, which takes the focus.
//
// It is left alone when the page did not change (the first load, another
// query or hash of the same page), when the address points at a part of the
// page, after a redirect, and when the page or an open dialog has already
// taken it. <main> can be focused only for as long as it has the focus, so a
// press on an empty place in it never focuses it.
export const usePageFocus = () => {
  const mainRef = useRef<HTMLElement>(null);
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const lastPathname = useRef(pathname);

  useEffect(() => {
    if (lastPathname.current === pathname) return;

    lastPathname.current = pathname;

    const main = mainRef.current;
    const focused = document.activeElement;
    const isTaken =
      (focused !== main && main?.contains(focused)) ||
      Boolean(focused?.closest('[role="dialog"]'));

    if (!main || hash || isTaken || navigationType === NavigationType.Replace)
      return;

    // Still focused from the last move: a focus it already has says nothing.
    main.blur();
    main.setAttribute("tabindex", "-1");
    main.addEventListener("blur", () => main.removeAttribute("tabindex"), {
      once: true,
    });
    main.focus({ preventScroll: true });
  }, [pathname, hash, navigationType]);

  return mainRef;
};
