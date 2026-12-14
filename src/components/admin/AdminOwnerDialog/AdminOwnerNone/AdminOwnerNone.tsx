import { Trans } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { AdminOwnerNoneProps } from "./AdminOwnerNone.types";

// The choice of no author, above the search, in the look of a found
// account: pressed when chosen.
export const AdminOwnerNone = ({
  isSelected,
  onSelect,
}: AdminOwnerNoneProps) => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onSelect}
    className={`flex w-full flex-col items-start gap-0.5 rounded-2xl border px-4 py-3 text-left text-gi-primary ${isSelected ? "border-gi-primary bg-gi-primary/8" : "border-gi-dark-ash hover:bg-gi-ash"} ${FOCUS_CLASS_NAME}`}
  >
    <span className="text-base leading-5 font-bold">
      <Trans>Bez autora</Trans>
    </span>
  </button>
);
