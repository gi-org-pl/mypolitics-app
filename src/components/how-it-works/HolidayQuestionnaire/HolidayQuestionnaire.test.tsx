import { fireEvent, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { HolidayAnswers } from "@/types/how-it-works";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HolidayQuestionnaire } from "./HolidayQuestionnaire";

const { quiz, answers: SAMPLE } = createHolidayExample();

const Questionnaire = ({ initial }: { initial: HolidayAnswers }) => {
  const [answers, setAnswers] = useState(initial);

  return (
    <HolidayQuestionnaire
      quiz={quiz}
      answers={answers}
      onPress={vi.fn()}
      onAnswer={(id, step) =>
        setAnswers((current) => ({ ...current, [id]: step }))
      }
      onRestart={() => setAnswers({})}
    />
  );
};

const getProgress = () =>
  screen.getByRole("progressbar").getAttribute("aria-valuenow");

describe("<HolidayQuestionnaire />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("given no answers", () => {
    it("asks the first question", () => {
      renderWithI18n(<Questionnaire initial={{}} />);

      expect(
        screen.getByRole("group", { name: "Wolę szlak niż plażę." }),
      ).toBeInTheDocument();
      expect(getProgress()).toBe("0");
    });
  });

  describe("when the last question is answered", () => {
    it("shows the list of the answers, and moves the focus to it", () => {
      renderWithI18n(
        <Questionnaire initial={{ ...SAMPLE, summit: undefined }} />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Pomiń" }));

      expect(getProgress()).toBe("100");
      expect(screen.getAllByRole("listitem")).toHaveLength(5);
      expect(document.activeElement).toContainElement(screen.getByRole("list"));
    });
  });

  describe("when an answer is opened from the list", () => {
    it("asks that question again, and goes back to the list", () => {
      renderWithI18n(<Questionnaire initial={SAMPLE} />);
      fireEvent.click(
        screen.getByRole("button", { name: /W wakacje trzeba się wyspać/ }),
      );

      expect(
        screen.getByRole("group", { name: "W wakacje trzeba się wyspać." }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Pomiń" }));

      expect(
        screen.getByRole("button", {
          name: /W wakacje trzeba się wyspać\..*Pominięte/,
        }),
      ).toBeInTheDocument();
    });
  });

  describe("when started again", () => {
    it("asks the first question", () => {
      renderWithI18n(<Questionnaire initial={SAMPLE} />);
      fireEvent.click(screen.getByRole("button", { name: "Od nowa" }));

      expect(
        screen.getByRole("group", { name: "Wolę szlak niż plażę." }),
      ).toBeInTheDocument();
    });
  });
});
