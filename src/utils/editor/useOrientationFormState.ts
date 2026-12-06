import { useState } from "react";

// Which orientation the editor's orientation form is open for: none (closed),
// a new one, or one of the pool. Every opening gets a key of its own, so
// the form starts again from the orientation's values.
export const useOrientationFormState = () => {
  const [opened, setOpened] = useState<{
    key: number;
    orientationId?: string;
  } | null>(null);
  const open = (orientationId?: string) =>
    setOpened((current) => ({
      key: (current?.key ?? 0) + 1,
      orientationId,
    }));

  return {
    opened,
    openNew: () => open(),
    open: (orientationId: string) => open(orientationId),
    close: () => setOpened(null),
  };
};
