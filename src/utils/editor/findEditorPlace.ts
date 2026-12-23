import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";

// The place of an entity in the open tab of the editor, or the tab itself
// when no entity is named.
export const findEditorPlace = (target?: string): HTMLElement | undefined =>
  target === undefined
    ? (document.querySelector<HTMLElement>('[role="tabpanel"]') ?? undefined)
    : [
        ...document.querySelectorAll<HTMLElement>(
          `[${EDITOR_ENTITY_ATTRIBUTE}]`,
        ),
      ].find(
        (element) => element.getAttribute(EDITOR_ENTITY_ATTRIBUTE) === target,
      );
