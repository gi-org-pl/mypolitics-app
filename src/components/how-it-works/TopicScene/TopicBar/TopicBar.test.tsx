import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getTopicShares } from "@/utils/how-it-works/getTopicShares";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { TopicBar } from "./TopicBar";

const { quiz, answers, result } = createHolidayExample();

const renderBar = (pickedId?: string) => {
  renderWithI18n(
    <ul>
      <TopicBar
        orientation={result.climber.orientation}
        before={60}
        after={61.54}
        topics={getTopicShares(
          quiz,
          answers,
          pickedId ? [pickedId] : [],
          "climber",
        )}
        pickedId={pickedId}
      />
    </ul>,
  );

  return screen
    .getAllByTestId("topic-segment")
    .map(({ firstElementChild }) =>
      firstElementChild?.getAttribute("data-pale"),
    );
};

describe("<TopicBar />", () => {
  describe("given no picked topic", () => {
    it("shows one percent and every topic in full colour", () => {
      expect(renderBar()).toEqual(["false", "false"]);
      expect(screen.getByText("60%")).toBeInTheDocument();
      expect(screen.queryByText("62%")).toBeNull();
    });
  });

  describe("given a picked topic", () => {
    it("shows the percent before and after, and dims the other topic", () => {
      expect(renderBar("place")).toEqual(["false", "true"]);
      expect(screen.getByText("60%")).toBeInTheDocument();
      expect(screen.getByText("62%")).toBeInTheDocument();
    });
  });
});
