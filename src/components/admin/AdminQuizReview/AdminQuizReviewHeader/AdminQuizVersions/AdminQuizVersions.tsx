import { useLingui } from "@lingui/react/macro";

import { ActionMenu } from "@/components/shared/ActionMenu/ActionMenu";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import type { AdminQuizVersionsProps } from "./AdminQuizVersions.types";
import { toVersionItem } from "./utils/toVersionItem";

// The switch between the versions of a quiz: which one this is, and a menu
// of all of them, the live one named. A quiz with one version has none.
export const AdminQuizVersions = ({
  surveyId,
  versions,
}: AdminQuizVersionsProps) => {
  const { t, i18n } = useLingui();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const current = versions.find(({ id }) => id === surveyId);
  const newest = versions[0]?.number;

  if (!current || versions.length < 2) return null;

  return (
    <ActionMenu
      title={t`Wersje quizu`}
      label={t`Wersja ${current.number} z ${newest}`}
      items={versions.map((version) => toVersionItem(version, surveyId, i18n))}
      layout={isPhone ? "sheet" : "popover"}
    />
  );
};
