import type { AvatarConfig, AvatarValue } from "@/types/avatar";

// An orientation's avatar as what the avatar component draws: an emoji, or
// the drawing's keys.
export const toAvatarRendererProps = (
  avatar: AvatarValue,
): { config?: AvatarConfig; emoji?: string } =>
  avatar.kind === "emoji" ? { emoji: avatar.emoji } : { config: avatar.config };
