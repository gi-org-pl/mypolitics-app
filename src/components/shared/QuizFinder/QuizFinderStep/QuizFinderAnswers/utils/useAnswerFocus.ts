import {
  type FocusEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import { getGroupRadios } from "./getGroupRadios";
import { getNextAnswerIndex } from "./getNextAnswerIndex";

// The focus of a radio group: which answer Tab reaches - the one at
// `startIndex` (the chosen one, or the first), then the last one that had the
// focus, however it got it - and the arrow keys, Home and End, which move the
// focus to another answer of the group without choosing it. With
// `isFocusedOnMount` that answer takes the focus as soon as the group is on
// the page: the group follows a choice the person has just made.
export const useAnswerFocus = (startIndex = 0, isFocusedOnMount = false) => {
  const groupRef = useRef<HTMLDivElement>(null);
  const hasFocused = useRef(false);
  const [focusIndex, setFocusIndex] = useState(startIndex);

  useEffect(() => {
    if (!isFocusedOnMount || hasFocused.current) return;

    hasFocused.current = true;
    getGroupRadios(groupRef.current)[startIndex]?.focus();
  }, [isFocusedOnMount, startIndex]);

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
