import type { StartButtonSurface } from "@/components/experiments/StartButton/StartButton.types";

// Room around the buttons for the ring of the round one and for the focus
// outline.
export const PANEL_CLASS_NAMES: Record<StartButtonSurface, string> = {
  light:
    "flex flex-wrap items-center gap-8 rounded-2xl border border-gi-light-gray-dark bg-white p-8",
  dark: "flex flex-wrap items-center gap-8 rounded-2xl bg-mp-dark-teal p-8",
};
