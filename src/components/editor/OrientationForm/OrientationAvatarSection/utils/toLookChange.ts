import type { AvatarConfig } from "@/types/avatar";
import type { OrientationLook } from "@/types/editor";

// What choosing a tile of the look changes: a style of the figure is the
// avatar in that style; the icon, the party logo and the own look are
// themselves. The avatar, the icon, the party logo and the own look are
// kept, so going back restores them.
export const toLookChange = (
  choice: string,
  avatar: AvatarConfig,
): { look: OrientationLook; avatar?: AvatarConfig } =>
  choice === "01" || choice === "04"
    ? { look: "avatar", avatar: { ...avatar, style: choice } }
    : { look: choice === "own" || choice === "party" ? choice : "icon" };
