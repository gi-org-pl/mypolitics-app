// popover: a menu under the button; sheet: one from the bottom of a phone.
export type ActionMenuLayout = "popover" | "sheet";

// One thing a menu offers: a link, or a button.
export interface ActionMenuItem {
  key: string;
  icon: string; // the address of its icon
  iconClassName?: string; // the colour of the icon; without it, of the words
  label: string;
  detail?: string; // a second, smaller line
  to?: string;
  isCurrent?: boolean; // the link of the page it stands on: filled
  isDanger?: boolean; // it deletes or turns down: drawn in red
  onSelect?: () => void;
}

export interface ActionMenuProps {
  title: string; // what the actions are on: names the menu, and the round button
  label?: string; // the words of the button; without them it is round, with dots
  items: ActionMenuItem[];
  layout: ActionMenuLayout;
  isBusy?: boolean; // a task is running: the button turns and waits
}
