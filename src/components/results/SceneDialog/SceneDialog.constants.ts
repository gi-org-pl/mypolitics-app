// A dialog wide enough for a picture with its answers beside it, from the
// tablet up. On a phone, where they lie one under the other, it always has
// the same height, so nothing jumps when another thing is picked.
export const WIDE_DIALOG_CLASS_NAME =
  "max-md:flex max-md:h-[calc(100dvh-2.5rem)] max-md:flex-col md:w-208 md:max-w-208 max-md:[&>*]:shrink-0 max-md:[&>:nth-child(2)]:flex max-md:[&>:nth-child(2)]:grow max-md:[&>:nth-child(2)]:flex-col";
