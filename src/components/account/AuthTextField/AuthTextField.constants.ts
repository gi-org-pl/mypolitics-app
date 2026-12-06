// The label above the field: 14 px, medium, as Athena's Input draws its own.
export const LABEL_CLASS_NAME = "text-sm leading-5 font-medium text-gi-primary";

// The box of the field: Athena's Input box with the app's text field type
// (TEXT_FIELD_CLASS_NAME) - 51 px high, a 16 px corner, the typed text bold,
// the keyboard outline around the box. A button at its end (the eye of a
// password) stands inside it.
export const BOX_CLASS_NAME =
  "flex w-full min-w-0 items-center gap-1 rounded-2xl border bg-white px-2.75 transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-gi-primary";

export const INPUT_CLASS_NAME =
  "min-w-0 flex-1 bg-transparent px-1 py-3.75 text-base leading-4.75 font-bold text-gi-primary outline-none placeholder:font-normal placeholder:text-gi-primary/50 disabled:opacity-40";

// What is wrong with the field, as Athena's Input draws its error.
export const ERROR_CLASS_NAME = "text-sm leading-5 text-gi-red";
