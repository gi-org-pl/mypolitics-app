import type { OrientationDrawnLook } from "@/types/editor";

// One tile of the choice: what it stands for, its name, and the
// orientation drawn as that choice would draw it.
export interface AvatarStyleChoice {
  value: string;
  label: string;
  look: OrientationDrawnLook;
}

export interface AvatarStyleSelectProps {
  labelledBy: string; // the id of the visible name of the field
  choices: readonly AvatarStyleChoice[];
  value: string; // the chosen tile
  color?: string; // the orientation colour
  onChange: (value: string) => void;
}
