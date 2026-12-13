import { useEffect, useRef } from "react";

// A ref for a box whose first link takes the focus once the box is on the
// page, when `isFocused` says so; it takes it once, not again on later
// renders.
export const useFirstLinkFocus = <Box extends HTMLElement>(
  isFocused = false,
) => {
  const ref = useRef<Box>(null);
  const hasFocused = useRef(false);

  useEffect(() => {
    if (!isFocused || hasFocused.current) return;

    hasFocused.current = true;
    ref.current?.querySelector<HTMLElement>("a[href]")?.focus();
  }, [isFocused]);

  return ref;
};
