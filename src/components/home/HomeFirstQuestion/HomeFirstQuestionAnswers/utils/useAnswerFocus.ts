import { type FocusEvent, type KeyboardEvent, useRef, useState } from "react";

import { getGroupRadios } from "./getGroupRadios";
import { getNextAnswerIndex } from "./getNextAnswerIndex";

// The focus of a radio group: which answer Tab reaches - the first, then the
// last one that had the focus, however it got it - and the arrow keys, Home
// and End, which move the focus to another answer of the group without
// choosing it.
export const useAnswerFocus = () => {
  const groupRef = useRef<HTMLDivElement>(null);
  const [focusIndex, setFocusIndex] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const radios = getGroupRadios(groupRef.current);
    const next = getNextAnswerIndex(event.key, focusIndex, radios.length);

    if (next === undefined) return;

    event.preventDefault();
    radios[next]?.focus();
  };

  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    const index = getGroupRadios(groupRef.current).indexOf(
      event.target as HTMLElement,
    );

    if (index >= 0) setFocusIndex(index);
  };

  return { groupRef, focusIndex, onKeyDown, onFocus };
};
