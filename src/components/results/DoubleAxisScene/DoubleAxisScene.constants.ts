import type { PoleSide } from "@/types/module-scene";

export const OTHER_SIDE: Record<PoleSide, PoleSide> = {
  start: "end",
  end: "start",
};
