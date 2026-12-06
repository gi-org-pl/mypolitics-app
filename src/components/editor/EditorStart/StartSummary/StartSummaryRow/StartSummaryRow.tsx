import type { StartSummaryRowProps } from "./StartSummaryRow.types";

// One line of the summary: the name with its hint under it, and the value at
// the end - a dash while there is none.
export const StartSummaryRow = ({
  name,
  hint,
  value,
}: StartSummaryRowProps) => (
  <div className="flex items-center gap-2 border-b border-gi-ash py-2.5">
    <dt className="flex min-w-0 flex-1 flex-col">
      <span className="text-base leading-5 text-gi-primary">{name}</span>
      {hint && (
        <span className="text-xs leading-3.5 text-gi-primary/50">{hint}</span>
      )}
    </dt>
    <dd
      className={`shrink-0 text-base leading-5 ${value === undefined ? "text-gi-primary/50" : "font-bold text-gi-primary"}`}
    >
      {value ?? "-"}
    </dd>
  </div>
);
