import { useCallback } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { makeSurveyPublic } from "@/services/admin/client/makeSurveyPublic";
import { setSurveyTags } from "@/services/admin/client/setSurveyTags";

import { needsPublicList } from "./needsPublicList";
import type { SaveSurveyTags } from "./useAdminQuizTags";

// The save of a quiz's tags. The places of the app the special tags drive
// read the API's public list, and a quiz sent from the editor is not on it,
// so an account that may (`canMakePublic`) makes the quiz public before the
// first such tag is saved. A refused change leaves the tags unsaved. The
// quiz stays public when the tag goes: without it no place shows the quiz.
export const useSaveQuizTags = (
  canMakePublic: boolean,
  onPublic: () => void,
): SaveSurveyTags =>
  useCallback<SaveSurveyTags>(
    async (surveyId, tags) => {
      const http = getAdminHttpClient();

      if (canMakePublic && needsPublicList(tags)) {
        const outcome = await makeSurveyPublic(http, surveyId);

        if (outcome.kind !== "public") return outcome;

        onPublic();
      }

      return setSurveyTags(http, surveyId, tags);
    },
    [canMakePublic, onPublic],
  );
