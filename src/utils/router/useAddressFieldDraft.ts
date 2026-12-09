import { useLayoutEffect, useRef, useState } from "react";

// The text of a field whose value lives in the address. Writing the address
// takes a moment in the app's router, longer than between two keys, and a
// controlled field puts its text back to the value it was given as soon as a
// key has been handled - so a field fed from the address alone loses letters
// typed quickly. The field shows its own draft instead: each change is shown
// at once and passed on. A value coming back from the address that is one of
// those changes is only their echo and leaves the draft alone; any other
// value (the search cleared by another control, the address read after
// hydration) replaces it.
export const useAddressFieldDraft = (
  value: string,
  onChange: (text: string) => void,
) => {
  const [draft, setDraft] = useState(value);
  const pending = useRef<string[]>([]);

  useLayoutEffect(() => {
    const index = pending.current.indexOf(value);

    if (index === -1) {
      pending.current = [];
      setDraft(value);
    } else {
      pending.current = pending.current.slice(index + 1);
    }
  }, [value]);

  return {
    draft,
    change: (text: string) => {
      pending.current.push(text);
      setDraft(text);
      onChange(text);
    },
  };
};
