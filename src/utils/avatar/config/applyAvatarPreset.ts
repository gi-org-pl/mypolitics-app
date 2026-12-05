import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarPreset } from "@/types/avatar";

// Choosing a preset (m or f): its parts and colours, keeping the style and the
// symbol.
export const applyAvatarPreset = (
  config: AvatarConfig,
  preset: AvatarPreset,
): AvatarConfig => ({
  ...config,
  preset,
  parts: { ...AVATAR_PRESETS[preset].parts },
  colors: { ...AVATAR_PRESETS[preset].colors },
});
