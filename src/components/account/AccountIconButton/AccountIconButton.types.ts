import type { Ref } from "react";

interface AccountIconButtonBase {
  label: string; // the accessible name, also shown as the tooltip
  icon: string; // the address of the icon, drawn in the colour of the button
  iconSize?: number; // px; 16 by default
  isQuiet?: boolean; // no outline: the lesser of two buttons side by side
}

// A button, or a link to a page of the app when `to` is given.
export type AccountIconButtonProps = AccountIconButtonBase &
  (
    | {
        to?: never;
        htmlType?: "button" | "submit";
        isBusy?: boolean; // its request is on the way: shown, not pressable
        buttonRef?: Ref<HTMLButtonElement>;
        onPress?: () => void;
      }
    | { to: string }
  );
