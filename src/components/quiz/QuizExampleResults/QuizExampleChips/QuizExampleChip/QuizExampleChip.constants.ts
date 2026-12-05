import { FOCUS_CLASS_NAME } from "@/constants/focus";

// A big chip of an example: 56 px, a bold label, the avatar at the start;
// filled while active, white otherwise.
export const CHIP_CLASS_NAME = `flex h-14 shrink-0 snap-center items-center gap-3 rounded-full border pr-5 pl-2 text-lg leading-none font-bold transition-colors ${FOCUS_CLASS_NAME}`;
export const ACTIVE_CLASS_NAME = "border-gi-primary bg-gi-primary text-white";
export const IDLE_CLASS_NAME =
  "border-gi-primary/10 bg-white text-gi-primary hover:bg-gi-ash";
