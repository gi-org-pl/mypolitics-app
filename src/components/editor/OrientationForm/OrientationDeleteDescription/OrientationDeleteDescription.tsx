import { Trans, useLingui } from "@lingui/react/macro";

import type { OrientationDeleteDescriptionProps } from "./OrientationDeleteDescription.types";
import { useUsedPlaces } from "./utils/useUsedPlaces";

// What deleting an orientation does, in the confirmation: every place it is
// used in, and that it disappears from all of them.
export const OrientationDeleteDescription = ({
  uses,
}: OrientationDeleteDescriptionProps) => {
  const { i18n } = useLingui();
  const places = useUsedPlaces(uses);

  if (places.length === 0) {
    return <Trans>Nie jest nigdzie użyta.</Trans>;
  }

  const where = new Intl.ListFormat(i18n.locale, {
    type: "conjunction",
  }).format(places);
  const isOnePlace =
    uses.questions + uses.axes.length + uses.modules.length === 1;

  return isOnePlace ? (
    <Trans>Jest użyta {where}. Zniknie z tego miejsca.</Trans>
  ) : (
    <Trans>Jest użyta {where}. Zniknie ze wszystkich tych miejsc.</Trans>
  );
};
