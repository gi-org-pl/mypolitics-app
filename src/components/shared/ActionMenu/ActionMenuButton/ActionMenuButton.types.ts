import type { ComponentProps } from "react";

import type { ActionMenuProps } from "../ActionMenu.types";

export type ActionMenuButtonProps = Pick<
  ActionMenuProps,
  "title" | "label" | "layout"
> & { isBusy: boolean } & Pick<
    ComponentProps<"button">,
    "ref" | "aria-haspopup" | "aria-expanded" | "aria-controls" | "onClick"
  >;
