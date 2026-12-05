import type { ReactNode } from "react";

// An action a module adds to its header, drawn before statistics and
// information, in the order given.
export interface ModuleWrapperAction {
  name: string; // the accessible name of the button
  icon: string; // the address of its icon
  onClick: () => void;
}

export interface ModuleWrapperProps {
  title?: ReactNode;
  ariaLabel?: string;
  actions?: ModuleWrapperAction[];
  onStatsClick?: () => void;
  onInfoClick?: () => void;
  children?: ReactNode;
}
