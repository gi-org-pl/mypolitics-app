import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";

const FOCUSABLE =
  'input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [contenteditable="true"], button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

// Brings the place of an entity into view and puts the focus on its first
// field - or on the place itself when it has none. True when the place is in
// the page.
export const focusEditorEntity = (target: string): boolean => {
  const place = [
    ...document.querySelectorAll<HTMLElement>(`[${EDITOR_ENTITY_ATTRIBUTE}]`),
  ].find((element) => element.getAttribute(EDITOR_ENTITY_ATTRIBUTE) === target);

  if (!place) return false;

  place.scrollIntoView?.({ block: "center" });

  const field = place.matches(FOCUSABLE)
    ? place
    : place.querySelector<HTMLElement>(FOCUSABLE);

  if (field) {
    field.focus();
  } else {
    if (!place.hasAttribute("tabindex")) place.tabIndex = -1;
    place.focus();
  }

  return true;
};
