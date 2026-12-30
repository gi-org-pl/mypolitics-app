import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { SurveyDemographicsFields } from "./SurveyDemographicsFields";

const OPTIONS = {
  age: [
    { value: "105", label: "40-49 lat" },
    { value: "106", label: "50-59 lat" },
  ],
  gender: [{ value: "female", label: "Kobieta" }],
  residenceAreaSize: [{ value: "village", label: "Wieś" }],
  education: [{ value: "higher", label: "Wyższe" }],
};

const renderFields = (isDisabled?: boolean) => {
  const onChange = vi.fn();

  renderWithI18n(
    <SurveyDemographicsFields
      options={OPTIONS}
      values={COMPLETE_DEMOGRAPHICS}
      onChange={onChange}
      isDisabled={isDisabled}
    />,
  );

  return { onChange };
};

describe("<SurveyDemographicsFields />", () => {
  it("shows the four fields with their values, in order", () => {
    renderFields();

    expect(
      screen.getAllByRole("button").map((field) => field.textContent),
    ).toEqual(["40-49 lat", "Kobieta", "Wieś", "Wyższe"]);
  });

  it("hands on all four values when one is changed", () => {
    const { onChange } = renderFields();
    const field = screen.getByRole("button", { name: "Wiek" });

    field.focus();
    fireEvent.keyDown(field, { key: "Enter" });
    fireEvent.click(screen.getByRole("menuitemradio", { name: "50-59 lat" }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith({
      ...COMPLETE_DEMOGRAPHICS,
      age: "106",
    });
  });

  it("given isDisabled disables every field", () => {
    renderFields(true);

    for (const field of screen.getAllByRole("button")) {
      expect(field).toHaveAttribute("aria-disabled", "true");
    }
  });
});
