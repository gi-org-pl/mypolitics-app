import { useLingui } from "@lingui/react";

import { LegalSummaryIcon } from "@/components/legal/LegalSummary/LegalSummaryItem/LegalSummaryIcon/LegalSummaryIcon";

import type { InfoCardsCardProps } from "./InfoCardsCard.types";

// One point of the section: its icon in a white badge beside its heading,
// and a sentence under them, on a light grey card.
export const InfoCardsCard = ({ item }: InfoCardsCardProps) => {
  const { i18n } = useLingui();

  return (
    <li className="flex w-full flex-col gap-2 rounded-lg bg-gi-light-gray p-4">
      <div className="flex items-center gap-3">
        <LegalSummaryIcon name={item.icon} />
        <h3 className="text-base leading-tight font-bold">
          {i18n._(item.heading)}
        </h3>
      </div>
      <p className="text-sm leading-normal">{i18n._(item.text)}</p>
    </li>
  );
};
