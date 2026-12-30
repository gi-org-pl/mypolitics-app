import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesSendHeader } from "./MyQuizzesSendHeader";

describe("<MyQuizzesSendHeader />", () => {
  it("says what the choice is for and counts it", () => {
    renderWithI18n(
      <MyQuizzesSendHeader chosenCount={2} total={4} isSending={false} />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Wyślij do sprawdzenia" }),
    ).toBeVisible();
    expect(screen.getByText("Zaznaczone: 2 z 4")).toBeVisible();
  });

  it.each([
    ["the quizzes are sent", { total: 4, isSending: true }],
    ["only quizzes sent back can be ticked", { total: 0, isSending: false }],
  ])("counts nothing while %s", (_, props) => {
    renderWithI18n(<MyQuizzesSendHeader chosenCount={0} {...props} />);

    expect(screen.queryByText(/^Zaznaczone/)).toBeNull();
  });
});
