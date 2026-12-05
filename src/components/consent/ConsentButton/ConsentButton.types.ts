import type { ReactNode } from "react";

export interface ConsentButtonProps {
  // The dark one is the action the dialog leads with; the light ones are
  // the others.
  tone: "dark" | "light";
  onClick: () => void;
  children: ReactNode;
}
