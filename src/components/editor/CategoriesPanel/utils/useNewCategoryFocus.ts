import { useLayoutEffect, useRef } from "react";

// After "Dodaj kategorię" the focus moves to the new category's name, so
// that it can be typed at once. `expect` is called just before the category
// is added; the first category id that was not in the list before takes the
// focus.
export const useNewCategoryFocus = (categoryIds: readonly string[]) => {
  const listRef = useRef<HTMLUListElement | null>(null);
  const knownRef = useRef<readonly string[] | null>(null);

  useLayoutEffect(() => {
    const known = knownRef.current;

    if (!known) return;

    const added = categoryIds.find((id) => !known.includes(id));

    if (!added) return;

    knownRef.current = null;
    listRef.current
      ?.querySelector<HTMLInputElement>(`[data-category-id="${added}"] input`)
      ?.focus();
  }, [categoryIds]);

  return {
    listRef,
    expect: () => {
      knownRef.current = categoryIds;
    },
  };
};
