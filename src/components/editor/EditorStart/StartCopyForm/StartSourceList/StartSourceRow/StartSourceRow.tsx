import { Trans } from "@lingui/react/macro";

import { TINT_CLASS_NAME } from "@/constants/motion";
import type { StartSourceRowProps } from "./StartSourceRow.types";
import { useSourceDetail } from "./utils/useSourceDetail";

// One quiz to copy from: a radio, its title in bold with what it holds
// under it, and the "Wzór" badge on the sample. The chosen row has a 2 px
// border drawn inside the 1 px one, so nothing moves.
export const StartSourceRow = ({
  source,
  groupName,
  isChecked,
  onSelect,
}: StartSourceRowProps) => {
  const detail = useSourceDetail(source);

  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gi-primary has-focus-visible:outline-solid ${isChecked ? "border-gi-primary ring-1 ring-gi-primary ring-inset" : "border-gi-ash hover:bg-gi-ash"} ${TINT_CLASS_NAME}`}
    >
      <input
        type="radio"
        name={groupName}
        checked={isChecked}
        onChange={onSelect}
        className="size-5 shrink-0 accent-gi-primary"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-base leading-5 font-bold wrap-break-word text-gi-primary">
          {source.title}
        </span>
        {detail && (
          <span className="text-sm leading-4.5 text-gi-primary/55">
            {detail}
          </span>
        )}
      </span>
      {source.kind === "sample" && (
        <span className="shrink-0 rounded-full bg-gi-green px-2 py-0.5 text-xs leading-3.5 font-bold text-white">
          <Trans>Wzór</Trans>
        </span>
      )}
    </label>
  );
};
