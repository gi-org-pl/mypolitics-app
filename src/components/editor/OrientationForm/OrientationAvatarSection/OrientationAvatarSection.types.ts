import type { OrientationFormValues } from "@/types/editor";

export type OrientationLookKey = "look" | "avatar" | "icon";

export interface OrientationAvatarSectionProps {
  idPrefix: string; // the id of the section's heading starts with it
  name: string; // the orientation's name as typed: the preview shows it, the symbols and icons that fit it are suggested
  color: string | number; // the orientation colour, a palette id or a colour: the disc of the avatar and of the icon
  look: Pick<OrientationFormValues, "look" | "avatar" | "icon" | "own">; // what it is drawn with; an empty symbol or icon follows the name
  usedSymbols?: readonly string[]; // the symbols of the other orientations, marked
  usedIcons?: readonly string[]; // the icons of the other orientations, marked
  className?: string; // where the form places the section
  onChange: <Key extends OrientationLookKey>(
    key: Key,
    value: OrientationFormValues[Key],
  ) => void;
}
