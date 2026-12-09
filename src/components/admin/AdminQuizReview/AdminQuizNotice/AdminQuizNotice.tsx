import { useLingui } from "@lingui/react/macro";

import { AdminNotice } from "../../AdminNotice/AdminNotice";
import { NOTICE_TEXTS } from "./AdminQuizNotice.constants";
import type { AdminQuizNoticeProps } from "./AdminQuizNotice.types";

// One line about the last step of the review, read out when it appears.
export const AdminQuizNotice = ({ notice }: AdminQuizNoticeProps) => {
  const { i18n } = useLingui();

  return <AdminNotice text={i18n._(NOTICE_TEXTS[notice])} />;
};
