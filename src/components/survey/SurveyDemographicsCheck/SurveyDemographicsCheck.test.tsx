import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useDemographicsOptions } from "@/utils/survey/demographics/useDemographicsOptions";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { SurveyDemographicsCheck } from "./SurveyDemographicsCheck";

const Check = () => (
  <SurveyDemographicsCheck
    options={useDemographicsOptions()}
    values={COMPLETE_DEMOGRAPHICS}
  />
);

describe("<SurveyDemographicsCheck />", () => {
  it("asks whether the four values are still right, and names each", () => {
    renderWithI18n(<Check />);

    expect(
      screen.getByRole("heading", { name: "Czy to nadal Twoje dane?" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual(
      ["Wiek", "Płeć", "Wielkość miejsca zamieszkania", "Wykształcenie"],
    );
    expect(
      screen.getAllByRole("definition").map((value) => value.textContent),
    ).toEqual(["40-49 lat", "Kobieta", "Wieś", "Wyższe"]);
  });
});
