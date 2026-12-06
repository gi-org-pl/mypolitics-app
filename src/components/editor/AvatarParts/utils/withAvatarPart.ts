import { NO_PART } from "@/constants/avatar/avatarParts";
import type { AvatarConfig } from "@/types/avatar";

// The avatar with one part changed; "none" leaves an optional part out.
export const withAvatarPart = (
  config: AvatarConfig,
  slot: string,
  part: string,
): AvatarConfig => {
  const { [slot]: _changed, ...others } = config.parts;

  return {
    ...config,
    parts: part === NO_PART ? others : { ...others, [slot]: part },
  };
};
