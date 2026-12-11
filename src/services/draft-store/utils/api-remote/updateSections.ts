import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import { createdEntitySchema } from "@/services/draft-store/schemas/createdEntity";
import type { SurveyPayload } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";

import { remapIds } from "./remapIds";

interface SectionUpdate {
  surveyId: string;
  sent: SurveyPayload["sections"];
  next: SurveyPayload["sections"];
  sectionIds: Record<string, string>;
  ids: Record<string, string>;
  isEverySectionStale: boolean; // an axis was removed or written again
}

// Brings the copy's result sections to the draft's modules: a module the
// draft no longer has is removed, a changed one - its place is one of its
// fields - is written over, a new one is added. Returns the draft module id
// -> API section id map after the writes.
export const updateSections = async (
  http: AxiosInstance,
  { surveyId, sent, next, sectionIds, ids, isEverySectionStale }: SectionUpdate,
): Promise<Record<string, string>> => {
  const result = { ...sectionIds };
  const nextIds = new Set(next.map(({ moduleId }) => moduleId));

  for (const { moduleId } of sent) {
    const current = result[moduleId];

    if (nextIds.has(moduleId) || !current) continue;

    await http.delete(SURVEY_WRITE_ENDPOINTS.section(surveyId, current));
    delete result[moduleId];
  }

  for (const { moduleId, request } of next) {
    const current = result[moduleId];
    const before = sent.find((section) => section.moduleId === moduleId);
    const body = remapIds(request, ids);

    if (!current) {
      const { data } = await http.post<unknown>(
        SURVEY_WRITE_ENDPOINTS.sections(surveyId),
        body,
      );

      result[moduleId] = createdEntitySchema.parse(data).id;
    } else if (isEverySectionStale || !isDeepEqual(before?.request, request))
      await http.put(SURVEY_WRITE_ENDPOINTS.section(surveyId, current), body);
  }

  return result;
};
