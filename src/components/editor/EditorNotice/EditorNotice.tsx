import warningIcon from "@/assets/icons/warning.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { EditorNoticeProps } from "./EditorNotice.types";

// What an editor card is missing, on a red band across the card under its
// head: the warning mark and one bold line.
export const EditorNotice = ({ children }: EditorNoticeProps) => (
  <p className="flex w-full items-center gap-2 bg-gi-red/8 px-3 py-2 text-sm leading-4.5 font-bold text-gi-red">
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
      style={getIconMaskStyle(warningIcon)}
    />
    <span className="min-w-0 flex-1 wrap-break-word">{children}</span>
  </p>
);
