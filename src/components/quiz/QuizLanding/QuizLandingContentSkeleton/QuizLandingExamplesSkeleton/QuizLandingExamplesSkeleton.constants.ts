// The heading takes a second line on a phone.
export const HEADING_LINES = ["w-full", "w-1/2 self-center md:hidden"];

// The three examples of the picker: the symbol alone on a phone, a pill with
// a name from the tablet up.
export const PICKER_WIDTHS = ["md:w-66", "md:w-74", "md:w-64"];

// The first module of each column of the poster, by the widths of the names
// over its bars. A narrow sheet has one column, so the second one is under
// the fold there.
export const MODULES = [
  {
    id: "first",
    className: "",
    rows: ["w-3/4", "w-3/5", "w-2/3", "w-1/2"],
  },
  {
    id: "second",
    className: "hidden @[44rem]:flex",
    rows: ["w-1/2", "w-2/3", "w-2/5", "w-3/5"],
  },
];
