import { useLingui } from "@lingui/react/macro";
import { useCallback, useState } from "react";
import type { NolanAxisDirection } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { UniversalAxisMarkAction } from "@/components/shared/UniversalAxis/UniversalAxis.types";
import type { NolanPoleSide } from "@/types/results";

import { SIDE_TITLES } from "../../../NolanChart.constants";

// Which side of a row's axis is explained in its dialog, and whether the
// dialog is open: each arrow of the row opens it for its side, named by the
// direction that side moves the taker. The side stays while the dialog
// closes, so it does not change under its closing; `close` stays the same
// between renders, as Athena's Modal needs of its onClose.
export const useSideDialog = (direction: NolanAxisDirection) => {
  const { i18n } = useLingui();
  const [side, setSide] = useState<NolanPoleSide>("start");
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const toAction = (next: NolanPoleSide): UniversalAxisMarkAction => ({
    label: i18n._(SIDE_TITLES[direction][next]),
    onClick: () => {
      setSide(next);
      setIsOpen(true);
    },
  });

  return {
    side,
    isOpen,
    close,
    markActions: { start: toAction("start"), end: toAction("end") },
  };
};
