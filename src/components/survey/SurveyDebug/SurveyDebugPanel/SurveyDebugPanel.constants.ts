// The dashed border marks the panel as a developer tool, not part of the
// quiz. On a wide screen it sticks below the header while the page scrolls,
// and is never taller than the window below that offset nor than the place
// it is given, so it ends before the footer and scrolls inside itself.
export const PANEL_CLASS_NAME =
  "flex w-full flex-col gap-4 rounded-3xl border-2 border-dashed border-gi-orange bg-white p-4 text-sm text-gi-light-primary xl:sticky xl:top-24 xl:max-h-[min(calc(100dvh-8rem),100%)] xl:overflow-y-auto";
