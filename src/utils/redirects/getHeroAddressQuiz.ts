import { HERO_ADDRESS_FORMER_QUIZ } from "@/constants/redirects";
import { decodeComparisonLink } from "@/utils/comparison/link/decodeComparisonLink";

import { isHeroAddress } from "./isHeroAddress";

// The slug of the quiz a visit to the standing address (`HERO_ADDRESS`) is
// for: the quiz in the hero. A comparison link there is for the quiz that had
// the address before, because the people in it have results of that quiz.
// Nothing while the hero has no quiz, or one with this very slug, which would
// lead the visit back here.
export const getHeroAddressQuiz = (
  params: URLSearchParams,
  heroSlug?: string,
): string | undefined => {
  if (decodeComparisonLink(params) !== undefined) {
    return HERO_ADDRESS_FORMER_QUIZ;
  }

  return isHeroAddress(heroSlug) ? undefined : heroSlug;
};
