import type { ProbeOfferPerson } from "../SurveyProbeOfferPicture.types";

export interface SurveyProbeOfferPeopleProps {
  people: readonly ProbeOfferPerson[]; // each with a symbol of its own
}
