import {
  SPLIT_COLOR_CLASS_NAMES,
  SPLIT_ORDER,
} from "./AgreementSplit.constants";
import type { AgreementSplitProps } from "./AgreementSplit.types";
import { SplitCount } from "./SplitCount/SplitCount";

// How the questions of two people split: a bar of the same answers, the
// different ones and those that cannot be compared, and a legend that says
// each count in words. The bar repeats the legend, so it is hidden from
// assistive technology.
export const AgreementSplit = ({ agreements }: AgreementSplitProps) => {
  const total = SPLIT_ORDER.reduce((sum, part) => sum + agreements[part], 0);

  return (
    <div className="flex flex-col gap-2">
      {total > 0 && (
        <div
          aria-hidden="true"
          data-testid="agreement-split-bar"
          className="flex h-2 overflow-hidden rounded-full bg-white"
        >
          {SPLIT_ORDER.map((part) => (
            <span
              key={part}
              className={`block h-full ${SPLIT_COLOR_CLASS_NAMES[part]}`}
              style={{ width: `${(agreements[part] / total) * 100}%` }}
            />
          ))}
        </div>
      )}
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm leading-5 text-gi-primary">
        {SPLIT_ORDER.map((part) => (
          <SplitCount
            key={part}
            part={part}
            count={agreements[part]}
            colorClassName={SPLIT_COLOR_CLASS_NAMES[part]}
          />
        ))}
      </ul>
    </div>
  );
};
