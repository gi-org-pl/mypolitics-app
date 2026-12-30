import { useLingui } from "@lingui/react/macro";

import { AdminPills } from "@/components/admin/AdminPills/AdminPills";
import { ADMIN_QUIZ_TABS } from "@/constants/admin-quizzes";

import type { AdminQuizTabsProps } from "./AdminQuizTabs.types";

// The statuses of the list, each with how many quizzes it holds.
export const AdminQuizTabs = ({
  tab,
  counts,
  onChange,
}: AdminQuizTabsProps) => {
  const { t, i18n } = useLingui();

  return (
    <AdminPills
      label={t`Status`}
      pills={ADMIN_QUIZ_TABS.map(({ value, label }) => ({
        value,
        label: i18n._(label),
        count: counts?.[value],
      }))}
      value={tab}
      onChange={onChange}
      className="max-md:order-2"
    />
  );
};
