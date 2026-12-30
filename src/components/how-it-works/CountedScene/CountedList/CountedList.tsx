import { useId } from "react";

import type { CountedListProps } from "./CountedList.types";

export const CountedList = ({ title, icon, items }: CountedListProps) => {
  const headingId = useId();

  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-4xl bg-gi-ash p-4 text-gi-primary md:gap-6 md:p-8">
      <h3
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-lg leading-[25px] font-bold md:text-2xl md:leading-8"
      >
        {title}
      </h3>
      <ul
        aria-labelledby={headingId}
        className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-base leading-5 md:grid-cols-1 md:gap-y-4 md:text-lg"
      >
        {items.map((item) => (
          <li key={item} className="flex min-w-0 items-center gap-2 md:gap-3">
            <img src={icon} alt="" className="size-5 shrink-0 md:size-6" />
            <span className="min-w-0 wrap-break-word">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
