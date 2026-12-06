import type { AvatarConfig } from "@/types/avatar";

export interface OrientationAvatarSectionProps {
  idPrefix: string; // the id of the section's heading starts with it
  name: string; // the orientation's name as typed: the preview shows it, the symbols that fit it are suggested
  color: string | number; // the orientation colour, a palette id or a colour: the disc of the avatar
  avatar: AvatarConfig; // the avatar being built; an empty symbol follows the name
  usedSymbols?: readonly string[]; // the symbols of the other orientations, marked
  className?: string; // where the form places the section
  onChange: (avatar: AvatarConfig) => void;
}
