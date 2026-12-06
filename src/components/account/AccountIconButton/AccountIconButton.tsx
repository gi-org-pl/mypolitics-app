import { Button } from "@gi-org-pl/athena";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AccountIconButtonProps } from "./AccountIconButton.types";

// The one control at the end of an account row: Athena's round icon button,
// outlined (quiet: without the outline), with the label as its name and its
// tooltip. A link to another page looks the same.
export const AccountIconButton = (props: AccountIconButtonProps) => {
  const { label, icon, iconSize = 16, isQuiet } = props;
  const glyph = (
    <span
      aria-hidden="true"
      className={`${BUTTON_ICON_MASK_CLASS_NAME} mask-contain`}
      style={{ ...getIconMaskStyle(icon), width: iconSize, height: iconSize }}
    />
  );
  const look = {
    type: isQuiet ? "ghost" : "outlined",
    variant: "primary",
    isIconButton: true,
    className: `size-10 shrink-0 ${FOCUS_CLASS_NAME}`,
  } as const;

  if (props.to !== undefined)
    return (
      <Button asChild {...look}>
        <Link to={props.to} aria-label={label} title={label}>
          {glyph}
        </Link>
      </Button>
    );

  return (
    <Button
      {...look}
      ref={props.buttonRef}
      htmlType={props.htmlType ?? "button"}
      aria-label={label}
      title={label}
      isLoading={props.isBusy}
      disabled={props.isBusy}
      onClick={props.onPress}
    >
      {glyph}
    </Button>
  );
};
