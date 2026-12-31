import { SurveyProbeOfferPeople } from "./SurveyProbeOfferPeople/SurveyProbeOfferPeople";
import {
  PEOPLE_ABOVE,
  PEOPLE_AFTER,
  PEOPLE_BEFORE,
  PEOPLE_BELOW,
} from "./SurveyProbeOfferPicture.constants";
import { SurveyProbeOfferPlace } from "./SurveyProbeOfferPlace/SurveyProbeOfferPlace";

// A crowd with one free place, for the reader. Decorative: the heading under
// it says the same. On a phone the rows are wider than the panel, which cuts
// them on both sides, so the free place is always in the middle.
export const SurveyProbeOfferPicture = () => (
  <div
    aria-hidden="true"
    className="flex h-49 w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-3xl bg-gi-light-primary md:h-60"
  >
    <div className="flex gap-2">
      <SurveyProbeOfferPeople people={PEOPLE_ABOVE} />
    </div>
    <div className="flex items-center gap-2">
      <SurveyProbeOfferPeople people={PEOPLE_BEFORE} />
      <SurveyProbeOfferPlace />
      <SurveyProbeOfferPeople people={PEOPLE_AFTER} />
    </div>
    <div className="flex gap-2">
      <SurveyProbeOfferPeople people={PEOPLE_BELOW} />
    </div>
  </div>
);
