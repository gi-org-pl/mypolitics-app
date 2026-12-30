import { Trans } from "@lingui/react/macro";
import { useState } from "react";

import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { OrientationDetailsDialog } from "@/components/shared/OrientationDetailsDialog/OrientationDetailsDialog";
import { TraitPill } from "@/components/shared/TraitPill/TraitPill";

import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { Orientation } from "@/types/orientation";
import { useOrientationComparison } from "@/utils/comparison/useOrientationComparison";
import { getOrientationDetails } from "@/utils/orientation/getOrientationDetails";
import type { TraitsProps } from "./Traits.types";
import { getTraitItems } from "./utils/getTraitItems";

// The traits a result earned, as pills. A pill opens the card of its trait,
// the one a mark at the end of an axis opens, where the card has something to
// offer: a description, or the comparison on a result screen that can compare
// with the trait. When it is not known which traits the result earned, the
// module says so and draws no pill: next to another side a pill would say that
// the taker does not have the trait.
export const Traits = ({
  title,
  traits,
  earnedIds,
  comparison,
  onStatsClick,
  onInfoClick,
}: TraitsProps) => {
  const items = getTraitItems({ traits, earnedIds, comparison });
  const isKnown = earnedIds !== undefined;
  const [open, setOpen] = useState<Orientation>();
  const orientationComparison = useOrientationComparison();
  const openDetails = getOrientationDetails(open);

  return (
    <ModuleWrapper
      title={title}
      onStatsClick={onStatsClick}
      onInfoClick={onInfoClick}
    >
      {isKnown && items.length > 0 ? (
        <ul className="flex min-w-0 flex-wrap gap-2.5">
          {items.map(({ orientation, holder }) => {
            const details = getOrientationDetails(orientation);
            const isOpenable =
              details &&
              (details.shortText ||
                orientationComparison?.canCompare(orientation.id));

            return (
              <li
                key={orientation.id}
                className={`flex max-w-full min-w-0 ${FADE_IN_CLASS_NAME}`}
              >
                <TraitPill
                  orientation={orientation}
                  holder={holder}
                  otherOrientation={comparison?.orientation}
                  onOpen={isOpenable ? () => setOpen(orientation) : undefined}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-base leading-5 text-gi-primary">
          {isKnown ? (
            <Trans>Brak zdobytych cech</Trans>
          ) : (
            <Trans>
              Nie wiadomo, jakie cechy ma ten wynik. Brakuje w nim zapisanych
              odpowiedzi.
            </Trans>
          )}
        </p>
      )}
      {open && openDetails && (
        <OrientationDetailsDialog
          orientation={open}
          details={openDetails}
          isOpen
          onClose={() => setOpen(undefined)}
          onCompare={
            orientationComparison?.canCompare(open.id)
              ? () => {
                  setOpen(undefined);
                  orientationComparison.compare(open.id);
                }
              : undefined
          }
        />
      )}
    </ModuleWrapper>
  );
};
