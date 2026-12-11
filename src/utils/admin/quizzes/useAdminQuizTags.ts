import { useCallback, useEffect, useRef, useState } from "react";

import { MAX_QUIZ_TAGS } from "@/constants/quiz-tags";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { setSurveyTags } from "@/services/admin/client/setSurveyTags";
import type { AdminFailure, SurveyTagsOutcome } from "@/types/admin";
import { toggleItem } from "@/utils/array/toggleItem";

export type SaveSurveyTags = (
  surveyId: string,
  tags: readonly string[],
) => Promise<SurveyTagsOutcome>;

const saveTags: SaveSurveyTags = (surveyId, tags) =>
  setSurveyTags(getAdminHttpClient(), surveyId, tags);

interface TagEdit {
  base?: readonly string[]; // the tags of the reading the edit started from
  shown: string[];
  failure?: AdminFailure;
}

// The tags of a quiz in its review, set a tag at a time. A toggle shows at
// once and saves the whole list; toggles made while a save runs are sent
// together after it, the last list winning. The tags the API answers with
// replace those shown. A failed save puts back the tags last saved and keeps
// the failure until the next toggle. A new reading of the quiz (`saved`
// changes) starts over from its tags. A tag is added only below the API's
// limit; taking one off always works.
export const useAdminQuizTags = (
  surveyId: string,
  saved: readonly string[] | undefined,
  save: SaveSurveyTags = saveTags,
): {
  tags: string[];
  failure?: AdminFailure;
  toggle: (tag: string) => void;
} => {
  const [edit, setEdit] = useState<TagEdit>({ shown: [] });
  const shown = useRef<string[]>([]);
  const confirmed = useRef<string[]>([]);
  const wanted = useRef<string[]>(undefined);
  const isSaving = useRef(false);
  const reading = useRef(0);

  useEffect(() => {
    reading.current += 1;
    shown.current = [...(saved ?? [])];
    confirmed.current = shown.current;
    wanted.current = undefined;
    setEdit({ base: saved, shown: shown.current });
  }, [saved]);

  const flush = useCallback(async () => {
    if (isSaving.current) return;

    isSaving.current = true;

    const started = reading.current;

    while (wanted.current && started === reading.current) {
      const sending = wanted.current;

      wanted.current = undefined;

      const outcome = await save(surveyId, sending);

      if (started !== reading.current) break;

      if (outcome.kind !== "saved") {
        wanted.current = undefined;
        shown.current = confirmed.current;
        setEdit((current) => ({
          ...current,
          shown: confirmed.current,
          failure: outcome,
        }));
        break;
      }

      confirmed.current = outcome.tags;

      if (!wanted.current) {
        shown.current = outcome.tags;
        setEdit((current) => ({ ...current, shown: outcome.tags }));
      }
    }

    isSaving.current = false;

    if (wanted.current) void flush();
  }, [save, surveyId]);

  const toggle = useCallback(
    (tag: string) => {
      const isAdding = !shown.current.includes(tag);

      if (isAdding && shown.current.length >= MAX_QUIZ_TAGS) return;

      const next = toggleItem(shown.current, tag);

      shown.current = next;
      wanted.current = next;
      setEdit((current) => ({ ...current, shown: next, failure: undefined }));
      void flush();
    },
    [flush],
  );

  const isCurrent = edit.base === saved;

  return {
    tags: isCurrent ? edit.shown : [...(saved ?? [])],
    failure: isCurrent ? edit.failure : undefined,
    toggle,
  };
};
