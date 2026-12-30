import speechBubbleIcon from "@/assets/icons/speech-bubble.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

// The mark beside the author's words. Always the icon: the pictures a quiz
// has are logos and banners, unreadable in a circle this small.
export const AuthorNoteMark = () => (
  <span
    aria-hidden="true"
    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gi-primary text-white"
  >
    <span
      className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
      style={getIconMaskStyle(speechBubbleIcon)}
    />
  </span>
);
