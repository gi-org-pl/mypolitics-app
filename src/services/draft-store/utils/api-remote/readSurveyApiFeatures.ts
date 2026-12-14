import type { AxiosInstance } from "axios";

import {
  NO_SURVEY_API_FEATURES,
  SURVEY_API_FEATURE_VERSIONS,
  SURVEY_API_STATUS_PATH,
} from "@/constants/draft-store";
import { apiStatusSchema } from "@/services/draft-store/schemas/apiStatus";
import type { SurveyApiFeatures } from "@/types/survey-publish";
import { isVersionAtLeast } from "@/utils/text/isVersionAtLeast";

// What the API in use takes beyond the fields every version has, from the
// version its status endpoint gives (at the API's origin, outside the
// versioned paths). A feature counts from the version that released it
// (`SURVEY_API_FEATURE_VERSIONS`). When the version cannot be read, the
// editor sends only what every version takes.
export const readSurveyApiFeatures = async (
  http: AxiosInstance,
): Promise<SurveyApiFeatures> => {
  try {
    const statusUrl = new URL(
      SURVEY_API_STATUS_PATH,
      http.defaults.baseURL ?? globalThis.location?.href,
    ).href;
    const { data } = await http.get<unknown>(statusUrl);
    const parsed = apiStatusSchema.safeParse(data);

    if (!parsed.success) return NO_SURVEY_API_FEATURES;

    const has = (feature: keyof SurveyApiFeatures) => {
      const since = SURVEY_API_FEATURE_VERSIONS[feature];

      return (
        since !== undefined && isVersionAtLeast(parsed.data.version, since)
      );
    };

    return {
      orientationTypes: has("orientationTypes"),
      editorKeys: has("editorKeys"),
    };
  } catch {
    return NO_SURVEY_API_FEATURES;
  }
};
