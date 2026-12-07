import { type RefObject, useEffect, useRef, useState } from "react";

import { useScrollAnchor } from "@/utils/scroll/useScrollAnchor";
import { queryLive } from "@/utils/transition/queryLive";

import { getCategoryMotionId } from "./getCategoryMotionId";

type FocusTarget = { key: string } | "return" | null;

interface OpenCategory {
  openKey: string | null;
  boxRef: RefObject<HTMLDivElement | null>;
  open: (key: string) => void;
  close: () => void;
  registerControl: (key: string) => (node: HTMLButtonElement | null) => void;
  returnControl: RefObject<HTMLButtonElement | null>;
}

const getHeading = (box: HTMLElement | null, key: string) =>
  queryLive(box, `[data-motion-id="${getCategoryMotionId(key)}"]`);

// Which category of a ranking is open, with the focus and the scroll kept
// where the visitor is across the change: opening a category keeps its
// heading in view (it travels to the top of the card, or the page is
// scrolled so it stays put when the top of the card is out of sight);
// closing it keeps the control of that category in view.
export const useOpenCategory = (keys: string[]): OpenCategory => {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const holdScroll = useScrollAnchor();
  const categoryControls = useRef(new Map<string, HTMLButtonElement>());
  const returnControl = useRef<HTMLButtonElement>(null);
  const focusTarget = useRef<FocusTarget>(null);

  const listedOpenKey =
    openKey !== null && keys.includes(openKey) ? openKey : null;
  const isOpenKeyStale = openKey !== null && listedOpenKey === null;

  useEffect(() => {
    if (isOpenKeyStale) setOpenKey(null);
  }, [isOpenKeyStale]);

  useEffect(() => {
    const target = focusTarget.current;

    focusTarget.current = null;

    if (target === "return") {
      returnControl.current?.focus({ preventScroll: true });
    } else if (target) {
      categoryControls.current.get(target.key)?.focus({ preventScroll: true });
    }
  });

  return {
    openKey: listedOpenKey,
    boxRef,
    open: (key) => {
      focusTarget.current = "return";
      holdScroll(getHeading(boxRef.current, key), () =>
        getHeading(boxRef.current, key),
      );
      setOpenKey(key);
    },
    close: () => {
      const key = listedOpenKey;

      focusTarget.current = key ? { key } : null;
      holdScroll(returnControl.current, () =>
        key ? categoryControls.current.get(key) : null,
      );
      setOpenKey(null);
    },
    registerControl: (key) => (node) => {
      if (node) categoryControls.current.set(key, node);
      else categoryControls.current.delete(key);
    },
    returnControl,
  };
};
