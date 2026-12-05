import { Plural } from "@lingui/react/macro";

import { Agreement } from "@/types/comparison";

import { SPLIT_COLOR_CLASS_NAMES } from "../AgreementSplit.constants";
import type { SplitCountProps } from "./SplitCount.types";

// One part of the legend of the split: the dot of its colour and its count
// in words.
export const SplitCount = ({ part, count }: SplitCountProps) => (
  <li className="flex items-center gap-1.5">
    <span
      aria-hidden="true"
      className={`size-2 shrink-0 rounded-full ${SPLIT_COLOR_CLASS_NAMES[part]}`}
    />
    {part === Agreement.Agree && (
      <Plural
        value={count}
        one="# taka sama odpowiedź"
        few="# takie same odpowiedzi"
        many="# takich samych odpowiedzi"
        other="# takich samych odpowiedzi"
      />
    )}
    {part === Agreement.Disagree && (
      <Plural
        value={count}
        one="# różna"
        few="# różne"
        many="# różnych"
        other="# różnych"
      />
    )}
    {part === Agreement.Neither && (
      <Plural value={count} one="# bez odpowiedzi" other="# bez odpowiedzi" />
    )}
  </li>
);
