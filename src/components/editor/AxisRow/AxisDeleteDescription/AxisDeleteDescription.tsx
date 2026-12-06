import { Trans, useLingui } from "@lingui/react/macro";

import type { AxisDeleteDescriptionProps } from "./AxisDeleteDescription.types";

// What deleting an axis does, in the confirmation: the result modules that
// show it lose it, and the orientations at its ends stay in the quiz.
export const AxisDeleteDescription = ({
  usedBy,
}: AxisDeleteDescriptionProps) => {
  const { i18n } = useLingui();

  if (usedBy.length === 0) {
    return <Trans>Orientacje z końców osi zostaną.</Trans>;
  }

  const modules = new Intl.ListFormat(i18n.locale, {
    type: "conjunction",
  }).format(usedBy);

  return usedBy.length === 1 ? (
    <Trans>
      Jest użyta w module {modules}. Zniknie z niego. Orientacje z końców osi
      zostaną.
    </Trans>
  ) : (
    <Trans>
      Jest użyta w modułach {modules}. Zniknie z nich. Orientacje z końców osi
      zostaną.
    </Trans>
  );
};
