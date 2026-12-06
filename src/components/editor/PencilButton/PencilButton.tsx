import { Button } from "@gi-org-pl/athena";

import pencilIcon from "@/assets/icons/pencil.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { PencilButtonProps } from "./PencilButton.types";

// A button of a module's settings that opens what it names to be edited
// (the axes, the names on the map): an outlined pill with a pencil, as
// wide as its name.
export const PencilButton = ({ children, onClick }: PencilButtonProps) => (
  <Button
    type="outlined"
    variant="primary"
    onClick={onClick}
    className={`h-10 self-start px-4 text-base leading-5 font-bold ${FOCUS_CLASS_NAME}`}
    LeftIcon={
      <span
        aria-hidden
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(pencilIcon)}
      />
    }
  >
    {children}
  </Button>
);
