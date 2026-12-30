import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { TopicScene } from "./TopicScene";

const { quiz, answers } = createHolidayExample();

const getRows = () =>
  screen.getAllByRole("listitem").map(({ textContent }) => textContent);

const pick = (name: string) =>
  fireEvent.click(screen.getByRole("radio", { name }));

describe("<TopicScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("when a topic is picked", () => {
    it("shows what it does to every percent", () => {
      renderWithI18n(
        <TopicScene quiz={quiz} answers={answers} isOwn={false} />,
      );
      pick("Miejsce");

      expect(getRows()).toEqual([
        "Taterniczka60%po wyborze tematu62%",
        "Baca50%po wyborze tematu54%",
        "Żeglarka30%po wyborze tematu27%",
        "Plażowicz20%po wyborze tematu19%",
      ]);

      pick("Tempo");

      expect(getRows()).toEqual([
        "Taterniczka60%po wyborze tematu58%",
        "Baca50%po wyborze tematu46%",
        "Żeglarka30%po wyborze tematu33%",
        "Plażowicz20%po wyborze tematu21%",
      ]);
    });
  });

  describe("when no topic is picked", () => {
    it("shows one percent for each character", () => {
      renderWithI18n(
        <TopicScene quiz={quiz} answers={answers} isOwn={false} />,
      );
      pick("Żaden");

      expect(getRows()).toEqual([
        "Taterniczka60%",
        "Baca50%",
        "Żeglarka30%",
        "Plażowicz20%",
      ]);
    });
  });
});
