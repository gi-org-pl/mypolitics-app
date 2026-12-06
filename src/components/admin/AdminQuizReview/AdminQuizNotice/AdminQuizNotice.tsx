import { useLingui } from "@lingui/react/macro";

import { NOTICE_TEXTS } from "./AdminQuizNotice.constants";
import type { AdminQuizNoticeProps } from "./AdminQuizNotice.types";

// One line about the last step, read out when it appears.
export const AdminQuizNotice = ({ notice }: AdminQuizNoticeProps) => {
  const { i18n } = useLingui();

  return (
    <p
      role="status"
      className="rounded-2xl bg-gi-ash px-4 py-3 text-sm leading-5 font-bold"
    >
      {i18n._(NOTICE_TEXTS[notice])}
    </p>
  );
};
