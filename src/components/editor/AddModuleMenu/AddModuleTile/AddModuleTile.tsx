import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { TINT_CLASS_NAME } from "@/constants/motion";
import { AddModuleThumbnail } from "./AddModuleThumbnail/AddModuleThumbnail";
import type { AddModuleTileProps } from "./AddModuleTile.types";

// One module type: its picture, its name and its line - the button's name
// and description. The whole tile adds
// it: the button under the name covers the tile, so the picture, which takes
// no presses, is part of the target, and the tile draws the keyboard focus.
// A type the quiz may have only once and already has is dimmed and marked
// "Dodany" in place of its line.
export const AddModuleTile = ({
  type,
  name,
  line,
  isAdded,
  onAdd,
}: AddModuleTileProps) => {
  const nameId = useId();
  const lineId = useId();

  return (
    <li
      className={`relative flex flex-col items-center gap-2 rounded-2xl border border-gi-dark-ash bg-white p-3 text-center ${isAdded ? "opacity-55" : "hover:bg-gi-ash has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gi-primary has-focus-visible:outline-solid"} ${TINT_CLASS_NAME}`}
    >
      <AddModuleThumbnail type={type} />
      <button
        type="button"
        disabled={isAdded}
        aria-labelledby={nameId}
        aria-describedby={lineId}
        onClick={onAdd}
        className="flex flex-col items-center gap-1 outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] enabled:cursor-pointer"
      >
        <span
          id={nameId}
          className="text-sm leading-4.5 font-bold text-gi-primary"
        >
          {name}
        </span>
        {isAdded ? (
          <span
            id={lineId}
            className="mt-1 flex h-6 items-center rounded-full bg-gi-ash px-2.5 text-sm leading-4.5 font-bold text-gi-primary"
          >
            <Trans>Dodany</Trans>
          </span>
        ) : (
          <span id={lineId} className="text-xs leading-4 text-gi-primary/60">
            {line}
          </span>
        )}
      </button>
    </li>
  );
};
