import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HOLIDAY_AXES, HOLIDAY_SCALE } from "@/constants/how-it-works";
import { ANSWER_STEPS } from "@/constants/quiz-draft";
import { getAxisShares } from "@/utils/axis/getAxisShares";
import { getHolidayResult } from "@/utils/how-it-works/getHolidayResult";
import { getMatchBand } from "@/utils/results/getMatchBand";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { getHeaderResult } from "@/utils/results/header/getHeaderResult";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HowItWorksRules } from "./HowItWorksRules";

const open = (question: string) => {
  renderWithI18n(<HowItWorksRules />);
  fireEvent.click(screen.getByText(question));

  return screen.getByText(question).closest("details")?.textContent;
};

describe("<HowItWorksRules />", () => {
  it("has every rule closed", () => {
    renderWithI18n(<HowItWorksRules />);

    for (const rule of screen.getAllByRole("group")) {
      expect(rule).not.toHaveAttribute("open");
    }
  });

  describe("given what a rule says", () => {
    it("gives 2 points for strongly and 1 for somewhat, as a new question does", () => {
      expect(open("Ile punktów daje odpowiedź?")).toContain(
        "„zdecydowanie” domyślnie daje 2 punkty, a „częściowo” 1 punkt",
      );
      expect(HOLIDAY_SCALE.map(({ weight }) => weight)).toEqual([2, 1, 1, 2]);
      expect(
        Object.values(ANSWER_STEPS).map(({ defaultWeight }) => defaultWeight),
      ).toEqual([2, 1, 1, 2]);
    });

    it("lowers percents for every skipped question", () => {
      const { quiz, answers, result } = createHolidayExample();

      expect(open("Co z pominiętym pytaniem?")).toContain(
        "tym niższy otrzymasz wynik procentowy",
      );
      expect(
        getHolidayResult(quiz, { ...answers, trail: null }).climber.value,
      ).toBeLessThan(result.climber.value);
    });

    it("weighs an important topic 1.5 times, which can lower a percent", () => {
      const { quiz, answers, result } = createHolidayExample();

      expect(open("O ile więcej waży ważny temat?")).toContain("1,5 raza");
      expect(HOLIDAY_AXES.map(({ weight }) => weight)).toEqual([1.5, 1.5]);
      expect(
        getHolidayResult(quiz, answers, ["pace"]).climber.value,
      ).toBeLessThan(result.climber.value);
    });

    it("turns 60% and 20% into 75% and 25% on an axis", () => {
      expect(open("Skąd biorą się liczby na osi?")).toContain(
        "60% i 20%, oś pokaże 75% i 25%",
      );
      expect(getAxisShares(60, 20)).toMatchObject({
        start: { displayValue: 75 },
        end: { displayValue: 25 },
      });
    });

    it("stands in the middle of the compass with equal percents", () => {
      expect(open("Jak trafiasz na swoje miejsce na kompasie?")).toContain(
        "punkt stoi pośrodku",
      );
      expect(
        getNolanPosition({ start: 40, end: 40 }, { start: 10, end: 10 }),
      ).toMatchObject({ x: 0, y: 0 });
    });

    it("matches from 80%, partly from 50%, and names nobody below 26%", () => {
      const orientation = { name: "Baca" };

      expect(open("Kiedy quiz mówi, że do kogoś pasujesz?")).toContain(
        "Od 80% to dopasowanie, a od 50% częściowe dopasowanie. Poniżej 26%",
      );
      expect([80, 79, 50, 49].map(getMatchBand)).toEqual([
        "match",
        "partial",
        "partial",
        "none",
      ]);
      expect(getHeaderResult(orientation, 26)?.name).toBe("Baca");
      expect(getHeaderResult(orientation, 25)).toBeNull();
    });
  });
});
