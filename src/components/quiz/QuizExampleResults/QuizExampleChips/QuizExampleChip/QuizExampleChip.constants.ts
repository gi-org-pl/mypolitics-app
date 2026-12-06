import { FOCUS_CLASS_NAME } from "@/constants/focus";

// An example's chip. On a phone it is the leader's symbol alone, a 64 px
// circle, so the three fit side by side; from the tablet up a 56 px pill with
// the symbol at the start and a bold name. It shows the pointer, and the
// chosen one is filled (and, on a phone, ringed and a little bigger).
export const CHIP_CLASS_NAME = `flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-[color,background-color,transform,box-shadow] duration-300 motion-reduce:transition-none size-16 p-1 md:size-auto md:h-14 md:justify-start md:gap-3 md:pr-5 md:pl-2 md:text-lg md:leading-none md:font-bold ${FOCUS_CLASS_NAME}`;
export const ACTIVE_CLASS_NAME =
  "border-gi-primary bg-gi-primary text-white max-md:scale-110 max-md:ring-2 max-md:ring-gi-primary max-md:ring-offset-2";
export const IDLE_CLASS_NAME =
  "border-gi-primary/10 bg-white text-gi-primary hover:bg-gi-ash";
