import { useLingui } from "@lingui/react/macro";

import { ActionMenu } from "@/components/shared/ActionMenu/ActionMenu";

import type { MyQuizMenuProps } from "./MyQuizMenu.types";
import { getMyQuizMenuItems } from "./utils/getMyQuizMenuItems";

// The "more" menu of a quiz of the author's list, where the quiz card has
// its play mark: a menu under the button on a card, a sheet in a phone's row.
export const MyQuizMenu = ({
  quiz,
  title,
  layout,
  isBusy = false,
  handlers,
}: MyQuizMenuProps) => {
  const { t, i18n } = useLingui();

  return (
    <ActionMenu
      title={title ?? quiz.title ?? t`Bez tytułu`}
      items={getMyQuizMenuItems(quiz, i18n, handlers)}
      layout={layout === "row" ? "sheet" : "popover"}
      isBusy={isBusy}
    />
  );
};
