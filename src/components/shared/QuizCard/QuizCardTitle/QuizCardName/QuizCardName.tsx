import type { CSSProperties } from "react";

import { getLongestWordWidth } from "@/utils/text/getLongestWordWidth";

import { NAME_SIZE_CLASS_NAME } from "./QuizCardName.constants";
import type { QuizCardNameProps } from "./QuizCardName.types";

// The name of a quiz in the title of its card, sized by the room the title
// has. The room is a container inside the title's link: one around the link
// would hold the area the link stretches over the card.
export const QuizCardName = ({ name }: QuizCardNameProps) => (
  <span className="@container block">
    <span
      className={NAME_SIZE_CLASS_NAME}
      style={
        {
          "--longest-word": Math.max(1, getLongestWordWidth(name)).toFixed(2),
        } as CSSProperties
      }
    >
      {name}
    </span>
  </span>
);
