import { useEffect, useRef, useState } from "react";

import type { AdminQuizPart } from "@/types/admin-quiz-view";

// Leads to the field for a new address: opens the settings, where it stands,
// and puts the focus in it once they are drawn.
export const useAddressFocus = (
  part: AdminQuizPart,
  setPart: (part: AdminQuizPart) => void,
) => {
  const addressesRef = useRef<HTMLDivElement>(null);
  const [isWanted, setIsWanted] = useState(false);

  useEffect(() => {
    if (!isWanted || part !== "settings") return;

    addressesRef.current?.querySelector("input")?.focus();
    setIsWanted(false);
  }, [isWanted, part]);

  const showAddresses = () => {
    if (part !== "settings") setPart("settings");
    setIsWanted(true);
  };

  return { addressesRef, showAddresses };
};
