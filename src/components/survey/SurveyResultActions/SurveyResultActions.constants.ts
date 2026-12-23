import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";

// The main action: the 48 px pill, grey while it is off.
export const ACTION_CLASS_NAME = `${TALL_BUTTON_CLASS_NAME} data-[disabled=true]:bg-gi-dark-ash`;

// The second action: the same pill in grey. Off, it differs only in the
// colour of its label.
export const SECOND_ACTION_CLASS_NAME = `${ACTION_CLASS_NAME} bg-gi-dark-ash hover:bg-gi-ash-hover`;

// The download icon follows the colour of its label.
export const ACTION_ICON_CLASS_NAME = `${BUTTON_ICON_MASK_CLASS_NAME} h-4 w-3.75 mask-contain`;
