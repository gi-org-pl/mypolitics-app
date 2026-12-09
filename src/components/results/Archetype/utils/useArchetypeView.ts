import { type RefObject, useEffect, useRef, useState } from "react";

import { useScrollAnchor } from "@/utils/scroll/useScrollAnchor";

import type { ArchetypeOpenableView, ArchetypeView } from "../Archetype.types";

interface ArchetypeViewAvailability {
  hasDescription: boolean;
  hasRanking: boolean;
}

interface ArchetypeViewState {
  openView: ArchetypeView;
  footRef: RefObject<HTMLDivElement | null>; // the row of controls under the view
  toggleView: (view: ArchetypeOpenableView) => void;
}

export const useArchetypeView = ({
  hasDescription,
  hasRanking,
}: ArchetypeViewAvailability): ArchetypeViewState => {
  const [view, setView] = useState<ArchetypeView>("summary");
  const footRef = useRef<HTMLDivElement>(null);
  const holdScroll = useScrollAnchor();

  const isStale =
    (view === "description" && !hasDescription) ||
    (view === "ranking" && !hasRanking);
  const openView = isStale ? "summary" : view;

  useEffect(() => {
    if (isStale) setView("summary");
  }, [isStale]);

  return {
    openView,
    footRef,
    toggleView: (target) => {
      holdScroll(footRef.current);
      setView(openView === target ? "summary" : target);
    },
  };
};
