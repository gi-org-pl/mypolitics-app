import { MOVE_CLASS_NAME } from "@/constants/motion";

// A mark of the other side, centred on its point and kept 14 px inside the
// edges of the map, so a disc at an edge or a corner stays whole.
export const CLAMPED_POINT_CLASS_NAME = `absolute top-[clamp(14px,var(--nolan-y),calc(100%-14px))] left-[clamp(14px,var(--nolan-x),calc(100%-14px))] -translate-1/2 ${MOVE_CLASS_NAME}`;
