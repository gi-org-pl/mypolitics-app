import { useEffect, useRef } from "react";

type FindPlace = (id?: string) => HTMLElement | null | undefined;

interface Removal {
  id: string;
  ids: readonly string[]; // before the removal
  focused: Element | null; // what had the focus when it was asked for
}

// An item removed from a list takes its remove button with it, and the
// focus would fall back to the top of the page. `expect` is called just
// before the item is removed; once it is out of `ids`, the focus moves to
// the item after it, to the one before it when it was the last, or - with
// none left - to what `findPlace` gives without an id. A place that is not
// a control takes the focus itself, so that no keyboard opens on a phone.
//
// The focus moves only when it did fall, or is still in the dialog that
// confirmed the removal and is fading out: an item can leave the list long
// after it was asked to, with the reader already somewhere else. It moves
// in an effect and not in a layout effect, since a dialog that closes first
// tries to give the focus back to the button that is gone.
export const useRemovalFocus = (
  ids: readonly string[],
  findPlace: FindPlace,
) => {
  const removalRef = useRef<Removal | null>(null);

  useEffect(() => {
    const removal = removalRef.current;

    if (!removal || ids.includes(removal.id)) return;

    removalRef.current = null;

    const active = document.activeElement;
    const isInItsDialog =
      active === removal.focused && !!active?.closest('[role="dialog"]');

    if (active !== document.body && !isInItsDialog) return;

    const index = removal.ids.indexOf(removal.id);
    const neighbour = [
      ...removal.ids.slice(index + 1),
      ...removal.ids.slice(0, Math.max(index, 0)).reverse(),
    ].find((id) => ids.includes(id));
    const place =
      (neighbour === undefined ? undefined : findPlace(neighbour)) ??
      findPlace();

    if (!place) return;

    if (place.tabIndex < 0) place.tabIndex = -1;
    place.focus({ preventScroll: true });
  });

  return {
    expect: (id: string) => {
      removalRef.current = { id, ids, focused: document.activeElement };
    },
  };
};
