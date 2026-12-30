import { FILL_CLASS_NAME } from "@/constants/motion";

import type { TopicLegendProps } from "./TopicLegend.types";

// The names of the topics, each over its part of the bars.
export const TopicLegend = ({ topics, pickedId }: TopicLegendProps) => (
  <p
    aria-hidden="true"
    className="flex w-full gap-1 text-sm leading-4.5 text-gi-dark-gray"
  >
    {topics.map(({ id, name, room }) => (
      <span
        key={id}
        data-picked={id === pickedId}
        className={`min-w-0 shrink data-[picked=true]:font-bold data-[picked=true]:text-gi-primary ${FILL_CLASS_NAME}`}
        style={{ width: `${room}%` }}
      >
        {name}
      </span>
    ))}
  </p>
);
