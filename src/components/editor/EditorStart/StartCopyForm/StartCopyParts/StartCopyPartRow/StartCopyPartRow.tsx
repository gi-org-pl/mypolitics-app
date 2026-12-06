import { Checkbox } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import type { StartCopyPartRowProps } from "./StartCopyPartRow.types";

// One part to copy: the row is the label of its tick, with the number the
// source has at the end; what belongs to the part comes under it.
export const StartCopyPartRow = ({
  name,
  count,
  isChecked,
  onToggle,
  children,
}: StartCopyPartRowProps) => {
  const { i18n } = useLingui();

  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-gi-ash px-3 py-2 hover:bg-gi-ash">
        <Checkbox size="big" checked={isChecked} onCheckedChange={onToggle} />
        <span className="min-w-0 flex-1 text-base leading-5 text-gi-primary">
          {name}
        </span>
        {count !== undefined && (
          <span className="shrink-0 text-sm leading-4.5 text-gi-primary/50">
            {i18n.number(count)}
          </span>
        )}
      </label>
      {children}
    </div>
  );
};
