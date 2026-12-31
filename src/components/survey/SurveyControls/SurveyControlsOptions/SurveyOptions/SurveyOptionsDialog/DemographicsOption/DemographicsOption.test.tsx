import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { readRememberedDemographics } from "@/utils/survey/remembered-demographics/readRememberedDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { DemographicsOption } from "./DemographicsOption";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const getField = (name: string) => screen.getByRole("button", { name });

describe("<DemographicsOption />", () => {
  beforeEach(() => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    renderWithI18n(<DemographicsOption />);
  });

  afterEach(() => localStorage.clear());

  it("shows the four remembered values", () => {
    expect(getField("Wiek")).toHaveTextContent("40-49 lat");
    expect(getField("Płeć")).toHaveTextContent("Kobieta");
    expect(getField("Wielkość miejsca zamieszkania")).toHaveTextContent("Wieś");
    expect(getField("Wykształcenie")).toHaveTextContent("Wyższe");
  });

  it("remembers a changed value at once", () => {
    const field = getField("Wiek");

    field.focus();
    fireEvent.keyDown(field, { key: "Enter" });
    fireEvent.click(screen.getByRole("menuitemradio", { name: "50-59 lat" }));

    expect(field).toHaveTextContent("50-59 lat");
    expect(sendPosthogEvent).not.toHaveBeenCalled();
    expect(readRememberedDemographics()).toEqual({
      ...COMPLETE_DEMOGRAPHICS,
      age: "106",
    });
  });

  it("removes them, and says so where the focus goes", () => {
    fireEvent.click(getField("Usuń dane"));

    expect(readRememberedDemographics()).toBeUndefined();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(
      screen.getByText("Dane usunięte. Zapytamy o nie na końcu quizu."),
    ).toHaveFocus();
    expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
      "quiz_setting_changed",
      { setting: "saved-data", value: "off" },
    );
  });
});
