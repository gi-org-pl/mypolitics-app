import type { OrientationAvatarProps } from "@/components/shared/OrientationAvatar/OrientationAvatar.types";

// One thing a dialog can explain.
export interface PickerThing
  extends Pick<OrientationAvatarProps, "imageUrl" | "color" | "avatar"> {
  id: string;
  name: string;
  label?: string; // what a screen reader reads, when the look says more than the name
  isMissing?: boolean; // the result does not have it. Default false
}

export interface ThingPickerProps {
  label: string; // what the things are
  things: readonly PickerThing[];
  picked: string; // its id
  onPick: (id: string) => void;
}
