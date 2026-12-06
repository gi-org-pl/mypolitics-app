import { useState } from "react";

import type { AxisSide } from "@/types/quiz-draft";

import type { CrowdedEnd } from "../KeepOrientationModal.types";

// Which orientation each crowded end keeps: its first one until the author
// picks another.
export const useKeptOrientations = (ends: readonly CrowdedEnd[]) => {
  const [picked, setPicked] = useState<Partial<Record<AxisSide, string>>>({});
  const values: Partial<Record<AxisSide, string>> = {};

  for (const end of ends) {
    const id = picked[end.side] ?? end.orientations[0]?.id;

    if (id !== undefined) values[end.side] = id;
  }

  return {
    values,
    keep: (side: AxisSide, id: string) =>
      setPicked((current) => ({ ...current, [side]: id })),
  };
};
