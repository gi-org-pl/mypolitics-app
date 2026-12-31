// The panel a quiz stands on: light orange under a reviewer's note, light
// red under a task that did not work, none otherwise.
export const MY_QUIZ_PANEL_CLASS_NAMES = {
  note: "bg-mp-orange/10 ring-1 ring-mp-orange/25 ring-inset",
  failure: "bg-gi-red/8 ring-1 ring-gi-red/20 ring-inset",
  none: "",
} as const;
