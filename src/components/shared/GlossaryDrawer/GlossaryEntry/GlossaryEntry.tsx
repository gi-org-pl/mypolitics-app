import { scrollIntoView } from "@/utils/dom/scrollIntoView";

import type { GlossaryEntryProps } from "./GlossaryEntry.types";

// One word and what it means. The entry the glossary was opened on stands
// out on a tint, in a larger type, and is scrolled to.
export const GlossaryEntry = ({
  id,
  term,
  text,
  isOpened = false,
}: GlossaryEntryProps) => (
  <div
    id={id}
    ref={isOpened ? scrollIntoView : undefined}
    data-opened={isOpened || undefined}
    className={`flex flex-col gap-1.5 rounded-2xl px-4 ${isOpened ? "bg-gi-ash py-3.5" : "py-3"}`}
  >
    <dt
      className={`font-bold wrap-break-word text-gi-primary ${isOpened ? "text-lg leading-5.5" : "text-base leading-5"}`}
    >
      {term}
    </dt>
    <dd
      className={`wrap-break-word ${isOpened ? "text-base leading-5.5 text-gi-primary/80" : "text-sm leading-5 text-gi-primary/70"}`}
    >
      {text}
    </dd>
  </div>
);
