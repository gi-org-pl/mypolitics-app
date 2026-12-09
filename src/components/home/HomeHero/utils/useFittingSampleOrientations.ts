import { useEffect, useMemo, useRef, useState } from "react";

import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

import { SAMPLE_NAME_HEIGHT_TOLERANCE_PX } from "../HomeHero.constants";

// The identities an example of the hero's card may show at its width now:
// those whose name takes no more height than the first example's, so the
// card keeps the height of the design and never grows for a long name.
// `names` are the names of all of them, for the card to lay out; the ref
// goes on the column where HomeHeroSampleSizer lays them out unseen, at the
// width a shown name gets: the first example's name
// (`data-sample-reference`) and every name an example can have
// (`data-sample-name`). They are measured after layout and again whenever
// one of them changes size - another width, a phone turned, the font
// arriving (a ResizeObserver, so nothing is measured in a loop). Until
// then - and in the prerender - no identity is ruled out.
export const useFittingSampleOrientations = (
  orientations: readonly QuizCatalogueOrientation[],
) => {
  const ref = useRef<HTMLDivElement>(null);
  // The names that fit, one per line; `null` until measured.
  const [fitting, setFitting] = useState<string | null>(null);
  const names = useMemo(
    () => orientations.map(({ name }) => name),
    [orientations],
  );
  const layoutKey = names.join("\n");

  useEffect(() => {
    const column = ref.current;
    const reference = column?.querySelector<HTMLElement>(
      "[data-sample-reference]",
    );

    if (!layoutKey || !column || !reference) return;

    const candidates = [
      ...column.querySelectorAll<HTMLElement>("[data-sample-name]"),
    ];

    const measure = () => {
      const limit =
        reference.getBoundingClientRect().height +
        SAMPLE_NAME_HEIGHT_TOLERANCE_PX;

      // The same names again are the same string: nothing draws again.
      setFitting(
        candidates
          .filter((name) => name.getBoundingClientRect().height <= limit)
          .map((name) => name.dataset.sampleName ?? "")
          .join("\n"),
      );
    };

    measure();

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);

    observer.observe(reference);
    for (const name of candidates) observer.observe(name);

    return () => observer.disconnect();
  }, [layoutKey]);

  const shown = useMemo(() => {
    if (fitting === null) return orientations;

    const fits = new Set(fitting.split("\n"));

    return orientations.filter(({ name }) => fits.has(name));
  }, [orientations, fitting]);

  return { ref, names, orientations: shown };
};
