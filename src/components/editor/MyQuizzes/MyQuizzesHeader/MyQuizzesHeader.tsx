import { Button } from "@gi-org-pl/athena";
import { Plural, Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import plusIcon from "@/assets/icons/plus.svg";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizzesHeaderProps } from "./MyQuizzesHeader.types";

// The top of the author's list: "Moje quizy", how many there are, and the
// way to a new quiz - beside the title on a computer, across the width
// under it on a phone.
export const MyQuizzesHeader = ({ count }: MyQuizzesHeaderProps) => (
  <header className="flex w-full flex-col gap-4 md:flex-row md:items-end md:justify-between">
    <div className="flex min-w-0 flex-col gap-1.5">
      <h1 className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[44px] md:leading-13">
        <Trans>Moje quizy</Trans>
      </h1>
      <p className="min-h-5.5 text-base leading-5.5 text-gi-dark-gray md:min-h-6 md:text-lg md:leading-6">
        {count !== undefined && (
          <Plural
            value={count}
            one="# quiz"
            few="# quizy"
            many="# quizów"
            other="# quizu"
          />
        )}
      </p>
    </div>
    <Button
      asChild
      type="primary"
      variant="primary"
      LeftIcon={
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(plusIcon)}
        />
      }
      className={`${TALL_BUTTON_CLASS_NAME} w-full gap-2 px-5 md:w-auto`}
    >
      <Link to={PATHS.editorNew}>
        <Trans>Nowy quiz</Trans>
      </Link>
    </Button>
  </header>
);
