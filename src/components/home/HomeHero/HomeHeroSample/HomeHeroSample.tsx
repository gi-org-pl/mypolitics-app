import { useLingui } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { clamp } from "@/utils/number/clamp";

import type { HomeHeroSampleProps } from "./HomeHeroSample.types";

// An example of what the quiz gives: a real identity of the quiz with its
// symbol and a confidence bar, on a dark card. No visible label (the owner's
// decision, #617); assistive technology hears that it is an example.
export const HomeHeroSample = ({
  orientation,
  confidence,
}: HomeHeroSampleProps) => {
  const { t } = useLingui();
  const value = Math.round(clamp(confidence, 0, 100));

  return (
    <figure
      aria-label={t`Przykładowy wynik`}
      className="flex w-full min-w-0 items-center gap-4 rounded-3xl border border-white/20 bg-mp-dark-teal/80 p-5 lg:w-95 lg:shrink-0"
    >
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        color={orientation.color}
        size="sample"
      />
      <div className="flex min-w-0 flex-col gap-2">
        <p className="font-(family-name:--font-family-poppins) text-xl leading-6.5 font-bold wrap-break-word">
          {orientation.name}
        </p>
        <p className="flex items-center gap-2.5 text-base leading-5 font-bold">
          <span
            aria-hidden="true"
            className="h-2 w-30 shrink-0 overflow-hidden rounded-full bg-white/20 md:w-37.5 forced-colors:border forced-colors:border-[color:CanvasText]"
          >
            <span
              data-testid="home-hero-sample-bar"
              className="block h-full rounded-full bg-white forced-colors:bg-[color:CanvasText]"
              style={{ width: `${value}%` }}
            />
          </span>
          <span aria-hidden="true">{`${value}%`}</span>
          <span className="sr-only">{t`${value}% pewności`}</span>
        </p>
      </div>
    </figure>
  );
};
