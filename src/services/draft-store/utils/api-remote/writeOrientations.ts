import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type {
  ApiOrientationRequest,
  SurveyPayload,
} from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";
import { withoutId } from "@/utils/object/withoutId";

import { remapIds } from "./remapIds";

interface OrientationWrite {
  surveyId: string;
  sent: SurveyPayload["orientations"];
  next: SurveyPayload["orientations"];
  ids: Record<string, string>;
  createId: () => string;
}

// Adds the draft's new orientations to the copy, each with an id of its own,
// and changes the ones that changed in place: an orientation keeps its API
// id. The API links an orientation only to orientations its survey already
// has (422), so a new one is added with the links it can have then, and
// changed once every new one is there. The ones the draft no longer has stay
// until nothing uses them (`removeDropped`). Returns the id map with the new
// orientations' ids.
export const writeOrientations = async (
  http: AxiosInstance,
  { surveyId, sent, next, ids, createId }: OrientationWrite,
): Promise<Record<string, string>> => {
  const result = { ...ids };
  // What the copy holds of each orientation, by the draft's id.
  const held = new Map<string, ApiOrientationRequest>(
    sent
      .filter(({ id }) => result[id] !== undefined)
      .map((orientation) => [orientation.id, orientation]),
  );

  for (const orientation of next) {
    if (held.has(orientation.id)) continue;

    const added = {
      ...orientation,
      linkedOrientations: orientation.linkedOrientations.filter((id) =>
        held.has(id),
      ),
    };

    result[orientation.id] = createId();
    await http.post(
      SURVEY_WRITE_ENDPOINTS.orientations(surveyId),
      remapIds(added, result),
    );
    held.set(orientation.id, added);
  }

  for (const orientation of next) {
    if (isDeepEqual(held.get(orientation.id), orientation)) continue;

    await http.put(
      SURVEY_WRITE_ENDPOINTS.orientation(surveyId, result[orientation.id]),
      withoutId(remapIds(orientation, result)),
    );
  }

  return result;
};
