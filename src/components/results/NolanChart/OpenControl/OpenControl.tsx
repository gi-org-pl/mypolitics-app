import { useLingui } from "@lingui/react/macro";
import type { Ref } from "react";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { TURN_CLASS_NAME } from "@/constants/motion";

const CONTROL_CLASS_NAME =
  "relative flex h-[33px] w-full cursor-pointer items-center justify-center rounded-b-2xl outline-none transition-colors duration-300 before:absolute before:inset-x-0 before:-top-3 before:bottom-0 before:content-[''] focus-visible:ring-[3px] focus-visible:ring-gi-secondary/50 focus-visible:ring-inset";

interface OpenControlProps {
  isOpen: boolean;
  controlsId: string;
  onToggle: () => void;
  ref?: Ref<HTMLButtonElement>;
}

export const OpenControl = ({
  isOpen,
  controlsId,
  onToggle,
  ref,
}: OpenControlProps) => {
  const { t } = useLingui();

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={isOpen}
      aria-controls={isOpen ? controlsId : undefined}
      aria-label={isOpen ? t`Ukryj osie` : t`Pokaż osie`}
      className={`${CONTROL_CLASS_NAME} ${
        isOpen
          ? "bg-gi-ash hover:bg-gi-dark-ash"
          : "border-t border-gi-ash hover:bg-gi-ash/50"
      }`}
      onClick={() => onToggle()}
    >
      <img
        src={chevronDownIcon}
        alt=""
        className={`${TURN_CLASS_NAME} ${isOpen ? "rotate-180" : ""}`}
      />
    </button>
  );
};
