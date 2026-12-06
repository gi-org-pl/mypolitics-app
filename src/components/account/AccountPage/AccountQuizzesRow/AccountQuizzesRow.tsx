import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import arrowRightIcon from "@/assets/icons/arrow-right.svg";
import quizIcon from "@/assets/icons/quiz.svg";
import { AccountIconButton } from "@/components/account/AccountIconButton/AccountIconButton";
import { AccountRow } from "@/components/account/AccountRow/AccountRow";
import { PATHS } from "@/constants/paths";

import type { AccountQuizzesRowProps } from "./AccountQuizzesRow.types";

// "Moje quizy": how many quizzes the person owns, and the way to their list
// in the editor.
export const AccountQuizzesRow = ({ count }: AccountQuizzesRowProps) => {
  const { t } = useLingui();

  return (
    <AccountRow
      icon={quizIcon}
      label={t`Moje quizy`}
      value={
        count === undefined
          ? undefined
          : t({
              message: plural(count, {
                one: "# quiz",
                few: "# quizy",
                many: "# quizów",
                other: "# quizu",
              }),
            })
      }
      action={
        <AccountIconButton
          label={t`Przejdź do moich quizów`}
          icon={arrowRightIcon}
          iconSize={18}
          to={PATHS.editor}
        />
      }
    />
  );
};
