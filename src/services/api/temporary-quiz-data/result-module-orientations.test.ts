import { describe, expect, it } from "vitest";

import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { SurveyLoadStatus } from "@/types/survey";

import presidentialExport from "./api-prezydencki2025.json";
import {
  TEMPORARY_RESULT_MODULE_LISTS,
  TEMPORARY_RESULT_MODULE_ORIENTATIONS,
} from "./index";
import { EARLIER_PRESIDENTIAL_ORIENTATIONS } from "./result-module-orientations.fixtures";
import {
  PRESIDENTIAL_SLUG,
  PRESIDENTIAL_SURVEY_ID,
} from "./result-modules.fixtures";

const latest = presidentialExport.surveys.pl;

// The presidential quiz with the orientations of one of its versions, read as
// the app reads the survey a result names.
const read = (
  surveyId: string,
  orientations: unknown = latest.orientations,
) => {
  const result = readSurvey({ ...latest, orientations }, [], surveyId, "pl");

  if (result.status !== SurveyLoadStatus.Ready)
    throw new Error("the presidential quiz was not read");

  return result.survey;
};

// Each module with the names of its orientations in place of their
// identifiers, which are all that differs between the versions.
const getNamedModules = ({
  orientations,
  resultModules,
}: ReturnType<typeof read>) =>
  resultModules.map((module) => ({
    ...module,
    orientationIds: module.orientationIds.map(
      (id) => orientations.find((orientation) => orientation.id === id)?.name,
    ),
  }));

describe("TEMPORARY_RESULT_MODULE_ORIENTATIONS", () => {
  it("holds the type and the name each orientation has in the latest version of the presidential quiz", () => {
    expect(TEMPORARY_RESULT_MODULE_ORIENTATIONS[PRESIDENTIAL_SLUG]).toEqual(
      Object.fromEntries(
        read(PRESIDENTIAL_SURVEY_ID).orientations.map(({ id, type, name }) => [
          id,
          { type, name },
        ]),
      ),
    );
  });

  it("leaves the modules of the latest version with the identifiers of the list", () => {
    expect(
      read(PRESIDENTIAL_SURVEY_ID).resultModules.map(
        ({ orientationIds }) => orientationIds,
      ),
    ).toEqual(
      TEMPORARY_RESULT_MODULE_LISTS[PRESIDENTIAL_SLUG].map(
        ({ orientationIds }) => orientationIds,
      ),
    );
  });

  describe.each(Object.entries(EARLIER_PRESIDENTIAL_ORIENTATIONS))(
    "given the earlier version %s",
    (surveyId, orientations) => {
      it("holds the same modules about the same orientations as the latest version", () => {
        const modules = getNamedModules(read(surveyId, orientations));

        expect(
          modules.map(({ orientationIds }) => orientationIds.length),
        ).toEqual([13, 13, 10, 13]);
        expect(modules).toEqual(getNamedModules(read(PRESIDENTIAL_SURVEY_ID)));
      });
    },
  );
});
