import { HERO_ADDRESS } from "@/constants/redirects";

// Whether the slug of an address is the standing one of the quiz in the hero,
// in any letter case, like the slug of a quiz.
export const isHeroAddress = (slug?: string): boolean =>
  slug?.toLowerCase() === HERO_ADDRESS;
