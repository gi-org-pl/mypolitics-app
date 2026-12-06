import type { Survey } from "@/types/survey";
import { toDisplayOrientation } from "@/utils/orientation/toDisplayOrientation";

import type { FillSourceOption } from "../SurveyDebugFill.types";

// The orientations of the quiz as sources of auto-fill, by name, so that a
// long list can be searched by eye. An orientation with no name is listed by
// its identifier.
export const getOrientationOptions = (
  survey: Pick<Survey, "orientations">,
  locale?: string,
): FillSourceOption[] =>
  survey.orientations
    .map((orientation) => ({
      id: orientation.id,
      label: toDisplayOrientation(orientation).name ?? orientation.id,
    }))
    .sort((first, second) => first.label.localeCompare(second.label, locale));
