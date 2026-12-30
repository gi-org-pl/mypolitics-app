import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesSendProgress } from "./MyQuizzesSendProgress";

describe("<MyQuizzesSendProgress />", () => {
  it("counts the quiz on its way and fills the line with those done", () => {
    renderWithI18n(
      <MyQuizzesSendProgress
        progress={{ quizKey: "device-d3", position: 3, total: 4 }}
      />,
    );

    expect(screen.getByText("Wysyłanie: 3 z 4")).toBeVisible();
    expect(screen.getByTestId("send-progress-fill")).toHaveStyle({
      width: "50%",
    });
  });
});
