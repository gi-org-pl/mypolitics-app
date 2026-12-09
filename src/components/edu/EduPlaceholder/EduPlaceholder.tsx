import type { EduPlaceholderProps } from "./EduPlaceholder.types";

// The place of a printed material that does not exist yet, marked as such: a
// dashed sheet in the A4 proportion with what belongs there and who makes it.
export const EduPlaceholder = ({ title, note }: EduPlaceholderProps) => (
  <div className="flex aspect-[210/297] w-full max-w-90 flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-gi-primary/30 bg-gi-light-gray/60 p-6 text-center text-gi-primary">
    <span className="text-base leading-5.5 font-bold">{title}</span>
    <span className="text-sm leading-5 text-gi-dark-gray">{note}</span>
  </div>
);
