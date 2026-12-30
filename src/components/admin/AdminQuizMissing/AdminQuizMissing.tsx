import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { PATHS } from "@/constants/paths";

// There is no quiz at this address of the panel: a way back to the list.
export const AdminQuizMissing = () => (
  <div className={NOTICE_CARD_CLASS_NAME}>
    <h2 className="text-lg leading-[21px] font-bold">
      <Trans>Nie ma takiego quizu</Trans>
    </h2>
    <Link
      to={PATHS.adminQuizzes()}
      className="font-bold underline underline-offset-2"
    >
      <Trans>Wróć do listy quizów</Trans>
    </Link>
  </div>
);
