import { useCallback, useEffect, useRef, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { setSurveySlugs } from "@/services/admin/client/setSurveySlugs";
import type { SurveySlugsFailure, SurveySlugsOutcome } from "@/types/admin";

export type SaveSurveySlugs = (
  surveyId: string,
  slugs: readonly string[],
) => Promise<SurveySlugsOutcome>;

const saveSlugs: SaveSurveySlugs = (surveyId, slugs) =>
  setSurveySlugs(getAdminHttpClient(), surveyId, slugs);

interface SlugEdit {
  base?: readonly string[]; // the slugs of the reading the edit started from
  slugs: string[];
  isSaving: boolean;
  failure?: SurveySlugsFailure;
}

// The slugs of a quiz in its review. A change sends the whole new list and
// resolves to whether it was saved; the list shown is the one the API
// answered with, so it changes only once a save is done. One save runs at a
// time: a change asked for while one runs is not sent. A refused save keeps
// the slugs last saved and its failure until the next change. A new reading
// of the quiz (`saved` changes) starts over from its slugs, and a save still
// running for the old one is ignored.
export const useAdminQuizSlugs = (
  surveyId: string,
  saved: readonly string[] | undefined,
  save: SaveSurveySlugs = saveSlugs,
): {
  slugs: string[];
  isSaving: boolean;
  failure?: SurveySlugsFailure;
  change: (slugs: readonly string[]) => Promise<boolean>;
} => {
  const [edit, setEdit] = useState<SlugEdit>({ slugs: [], isSaving: false });
  const isSaving = useRef(false);
  const reading = useRef(0);

  useEffect(() => {
    reading.current += 1;
    isSaving.current = false;
    setEdit({ base: saved, slugs: [...(saved ?? [])], isSaving: false });
  }, [saved]);

  const change = useCallback(
    async (slugs: readonly string[]) => {
      if (isSaving.current) return false;

      isSaving.current = true;
      setEdit((current) => ({
        ...current,
        isSaving: true,
        failure: undefined,
      }));

      const started = reading.current;
      const outcome = await save(surveyId, slugs);

      if (started !== reading.current) return false;

      isSaving.current = false;
      setEdit((current) =>
        outcome.kind === "saved"
          ? { ...current, slugs: outcome.slugs, isSaving: false }
          : { ...current, isSaving: false, failure: outcome },
      );

      return outcome.kind === "saved";
    },
    [save, surveyId],
  );

  const isCurrent = edit.base === saved;

  return {
    slugs: isCurrent ? edit.slugs : [...(saved ?? [])],
    isSaving: isCurrent && edit.isSaving,
    failure: isCurrent ? edit.failure : undefined,
    change,
  };
};
