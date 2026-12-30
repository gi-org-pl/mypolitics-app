import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";

import type { SurveyProbeOfferPeopleProps } from "./SurveyProbeOfferPeople.types";

export const SurveyProbeOfferPeople = ({
  people,
}: SurveyProbeOfferPeopleProps) =>
  people.map(({ config, color }) => (
    <span key={config.symbol} className="flex size-17 shrink-0 md:size-21">
      <AvatarRenderer config={config} color={color} size="fill" />
    </span>
  ));
