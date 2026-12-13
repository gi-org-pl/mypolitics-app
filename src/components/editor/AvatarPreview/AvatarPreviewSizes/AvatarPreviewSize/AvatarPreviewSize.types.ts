import type { OrientationDrawnLook } from "@/types/editor";
import type { PREVIEW_SIZES } from "../../AvatarPreview.constants";

export interface AvatarPreviewSizeProps {
  look: OrientationDrawnLook;
  color?: string;
  size: (typeof PREVIEW_SIZES)[number]; // in px
}
