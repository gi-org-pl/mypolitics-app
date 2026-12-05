import { Trans, useLingui } from "@lingui/react/macro";
import { useEffect } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { POP_IN_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";

import type { WeightMenuOptionsProps } from "./WeightMenuOptions.types";

// The weights to pick from, over the list: "Waga odpowiedzi" and ×1-×4,
// the current one marked. The first option takes the focus when it opens.
// It pops in from the corner it hangs from.
export const WeightMenuOptions = ({
  menuId,
  menuRef,
  presets,
  value,
  onPick,
}: WeightMenuOptionsProps) => {
  const { t } = useLingui();

  useEffect(() => {
    menuRef.current
      ?.querySelector<HTMLButtonElement>("[role=menuitemradio]")
      ?.focus();
  }, [menuRef]);

  return (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={t`Waga odpowiedzi`}
      className={`absolute top-full right-0 z-20 mt-1 flex origin-top-right flex-col gap-2 rounded-2xl border border-gi-light-gray-dark bg-white p-3 shadow-lg ${POP_IN_CLASS_NAME}`}
    >
      <span aria-hidden="true" className="text-xs leading-4 text-gi-dark-gray">
        <Trans>Waga odpowiedzi</Trans>
      </span>
      <div className="flex gap-2">
        {presets.map((weight) => (
          <button
            key={weight}
            type="button"
            role="menuitemradio"
            aria-checked={weight === value}
            onClick={() => onPick(weight)}
            className={`flex size-10 items-center justify-center rounded-full text-sm leading-5 font-bold ${weight === value ? "bg-gi-primary text-white" : "border border-gi-light-gray-dark text-gi-primary hover:bg-gi-ash"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
          >
            ×{weight}
          </button>
        ))}
      </div>
    </div>
  );
};
