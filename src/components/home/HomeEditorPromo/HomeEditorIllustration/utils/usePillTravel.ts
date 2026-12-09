import { useLayoutEffect, useRef, useState } from "react";

import type { PillTravel } from "../HomeEditorIllustration.types";
import { getPillTravel } from "./getPillTravel";

// The way of the pill in the air, measured each time the pill is lifted, so
// it follows the card at whatever width it has then. It is measured before
// the frame is painted, and stays as it was while the pill is down.
export const usePillTravel = (isLifted: boolean) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState<PillTravel | null>(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const from = fromRef.current;
    const to = toRef.current;

    if (!isLifted || !card || !from || !to) return;

    setTravel(
      getPillTravel(
        card.getBoundingClientRect(),
        from.getBoundingClientRect(),
        to.getBoundingClientRect(),
      ),
    );
  }, [isLifted]);

  return { cardRef, fromRef, toRef, travel };
};
