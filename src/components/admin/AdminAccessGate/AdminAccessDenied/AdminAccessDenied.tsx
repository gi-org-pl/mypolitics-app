import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { PATHS } from "@/constants/paths";

// A signed-in person who is neither an admin nor a reviewer: the panel is
// not theirs, and the way home.
export const AdminAccessDenied = () => (
  <div className={NOTICE_CARD_CLASS_NAME}>
    <h1 className="text-lg leading-[21px] font-bold">
      <Trans>Brak dostępu</Trans>
    </h1>
    <p>
      <Trans>Ta część jest dla administratorów i recenzentów myPolitics.</Trans>
    </p>
    <Button
      asChild
      type="primary"
      variant="primary"
      className={TALL_BUTTON_CLASS_NAME}
    >
      <Link to={PATHS.home}>
        <Trans>Strona główna</Trans>
      </Link>
    </Button>
  </div>
);
