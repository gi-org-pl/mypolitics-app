import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";

// A row at least 56 px high (64 px from the tablet up): the symbol, then the
// name in full on as many lines as it takes.
export const CARD_CLASS_NAME =
  "flex min-h-14 w-full min-w-0 items-center gap-3 rounded-3xl border border-gi-primary/10 px-3 py-2 text-left md:min-h-16";

// A card that opens is filled, as the page's other choices are.
export const OPENABLE_CLASS_NAME = `cursor-pointer bg-white hover:bg-gi-ash active:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`;
