import { useCallback, useId, useRef, useState } from "react";

// Whether the filters are open (the sheet of a phone or one menu), the button
// that opens them and the id that ties the two. Closing them with their main
// button gives the focus back to the button, as Escape does, so it does not
// fall to the page.
export const useFiltersDisclosure = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  return {
    id,
    isOpen,
    buttonRef,
    toggle: useCallback(() => setIsOpen((open) => !open), []),
    close: useCallback(() => setIsOpen(false), []),
    finish: useCallback(() => {
      setIsOpen(false);
      buttonRef.current?.focus();
    }, []),
  };
};
