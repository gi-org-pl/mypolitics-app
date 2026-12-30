import type { AnswerGroup } from "@/types/module-scene";

import { AnswerCard } from "./AnswerCard/AnswerCard";
import { useAnswerCount } from "./utils/useAnswerCount";

interface AnswerSectionProps {
  group: AnswerGroup;
}

// Answers that did the same, under a heading that says what, and how many
// they are. The heading stays in view while they scroll - on a phone right
// under the title of the sheet.
export const AnswerSection = ({
  group: { title, items, isQuiet },
}: AnswerSectionProps) => {
  const count = useAnswerCount(items);

  return (
    <div className="flex flex-col">
      <h3 className="sticky z-10 flex items-baseline justify-between gap-3 bg-white py-1.5 text-sm leading-5 font-bold text-gi-primary max-md:top-[33px] max-md:-mx-[23px] max-md:px-[23px] md:top-0">
        <span className="min-w-0 wrap-break-word">{title}</span>{" "}
        <span className="shrink-0 font-normal text-gi-dark-gray">{count}</span>
      </h3>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <AnswerCard item={item} isQuiet={isQuiet} />
          </li>
        ))}
      </ul>
    </div>
  );
};
