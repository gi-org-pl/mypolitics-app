import type { MouseEvent } from "react";
import { useNavigate } from "react-router";

const hasModifier = (event: MouseEvent): boolean =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

// A click handler for a block of HTML whose links to pages of the app should
// open them as the app's own links do, without loading the whole app again.
// The text of a legal document is HTML built from Markdown, so its links are
// plain anchors that React Router does not see. A click with a modifier key
// or another button, and a link to another site, an e-mail address, an
// anchor of the same page or a new tab, is left to the browser.
export const useInternalLinkNavigation = () => {
  const navigate = useNavigate();

  return (event: MouseEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.button !== 0 || hasModifier(event)) {
      return;
    }

    // React hands an element as the target of a click, also when the click
    // lands on text.
    const link = (event.target as Element).closest("a");
    const href = link?.getAttribute("href") ?? "";

    if (!link || (link.target && link.target !== "_self")) return;
    if (!href.startsWith("/") || href.startsWith("//")) return;

    event.preventDefault();
    navigate(href);
  };
};
