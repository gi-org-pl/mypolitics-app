import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toSingleLine } from "@/utils/text/toSingleLine";

import {
  CARD_CLASS_NAME,
  OPENABLE_CLASS_NAME,
} from "./QuizOrientationCard.constants";
import type { QuizOrientationCardProps } from "./QuizOrientationCard.types";

// One orientation a quiz can give: its symbol and its name. The whole card is
// the button that opens what there is to read about it, with the chevron the
// rows of the comparison's orientations have; with nothing to read it is
// plain text.
export const QuizOrientationCard = ({
  orientation: { name, imageUrl, avatar, color },
  onOpen,
}: QuizOrientationCardProps) => {
  const Root = onOpen ? "button" : "div";
  const rootProps = onOpen
    ? ({
        type: "button",
        onClick: onOpen,
        "aria-haspopup": "dialog",
      } as const)
    : {};

  return (
    <Root
      {...rootProps}
      className={`${CARD_CLASS_NAME} ${onOpen ? OPENABLE_CLASS_NAME : ""}`}
    >
      <OrientationAvatar
        imageUrl={imageUrl}
        avatar={avatar}
        color={color}
        size="large"
        isLazy
      />
      <span className="min-w-0 flex-1 text-base leading-5 font-bold wrap-break-word text-gi-primary">
        {toSingleLine(name)}
      </span>
      {onOpen && (
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} mr-1 h-1.5 w-2.5 shrink-0 -rotate-90 text-gi-primary mask-contain`}
          style={getIconMaskStyle(chevronDownIcon)}
        />
      )}
    </Root>
  );
};
