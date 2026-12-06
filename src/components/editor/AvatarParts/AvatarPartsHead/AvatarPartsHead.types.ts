import type { AvatarConfig } from "@/types/avatar";

export interface AvatarPartsHeadProps {
  headingId: string; // the id the heading gets: it names the part editor
  config: AvatarConfig;
  onChange: (config: AvatarConfig) => void;
}
