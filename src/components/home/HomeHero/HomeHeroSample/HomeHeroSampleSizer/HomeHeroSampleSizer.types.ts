import type { Ref } from "react";

export interface HomeHeroSampleSizerProps {
  ref?: Ref<HTMLDivElement>; // the column of names, to measure which fit
  name: string; // the first example's name, which sets the card's height
  names: readonly string[]; // every name an example can have
}
