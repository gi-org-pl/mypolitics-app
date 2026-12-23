import { useLingui } from "@lingui/react/macro";

import { clamp } from "@/utils/number/clamp";

import type { HomeHeroSampleProps } from "./HomeHeroSample.types";
import { HomeHeroSampleExample } from "./HomeHeroSampleExample/HomeHeroSampleExample";
import { HomeHeroSampleSizer } from "./HomeHeroSampleSizer/HomeHeroSampleSizer";

// An example of what the quiz gives: real identities of the quiz, one after
// another, each with its symbol and a confidence bar, on a dark card that
// keeps the height of the first example (HomeHeroSampleSizer, which also
// lays out every name for the hero to measure) and hides what slides past
// its edges. No visible label (the owner's decision, #617). The changing
// examples are decoration and are hidden from assistive technology, which
// hears that this is an example and one example that does not change. On the
// narrowest phones the card gives some of its padding to the names.
export const HomeHeroSample = ({
  ref,
  orientation,
  confidence,
  examples,
  names,
  sizerRef,
}: HomeHeroSampleProps) => {
  const { t } = useLingui();
  const value = Math.round(clamp(confidence, 0, 100));

  return (
    <figure
      ref={ref}
      aria-label={t`Przykładowy wynik`}
      className="flex w-full min-w-0 overflow-hidden rounded-3xl border border-white/20 bg-mp-dark-teal/80 p-5 max-[360px]:p-4 lg:w-95 lg:shrink-0"
    >
      <div aria-hidden="true" className="grid w-full min-w-0 grid-cols-1">
        <HomeHeroSampleSizer
          ref={sizerRef}
          name={orientation.name}
          names={names}
        />
        {examples.map((example) => (
          <HomeHeroSampleExample
            key={example.id}
            orientation={example.orientation}
            confidence={example.confidence}
            motion={example.motion}
          />
        ))}
      </div>
      <p className="sr-only">{orientation.name}</p>
      <p className="sr-only">{t`${value}% pewności`}</p>
    </figure>
  );
};
