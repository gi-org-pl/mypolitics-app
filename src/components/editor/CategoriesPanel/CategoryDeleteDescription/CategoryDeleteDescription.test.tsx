import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CategoryDeleteDescription } from "./CategoryDeleteDescription";

const describeDelete = (questionCount: number, axisCount: number) =>
  renderWithI18n(
    <p>
      <CategoryDeleteDescription
        questionCount={questionCount}
        axisCount={axisCount}
      />
    </p>,
  )
    .container.textContent?.replace(/\s+/g, " ")
    .trim();

describe("<CategoryDeleteDescription />", () => {
  describe("given questions only", () => {
    it("counts them and says they stay without a category", () => {
      expect(describeDelete(2, 0)).toBe(
        "Ma 2 pytania. Pytania zostaną, ale bez kategorii - wybierzesz im nową.",
      );
      expect(describeDelete(1, 0)).toBe(
        "Ma 1 pytanie. Pytania zostaną, ale bez kategorii - wybierzesz im nową.",
      );
      expect(describeDelete(5, 0)).toContain("Ma 5 pytań.");
    });
  });

  describe("given axes only", () => {
    it("counts them and says they stay without a category", () => {
      expect(describeDelete(0, 3)).toBe(
        "Należą do niej 3 osie. Osie zostaną, ale bez kategorii.",
      );
      expect(describeDelete(0, 5)).toContain("Należy do niej 5 osi.");
    });
  });

  describe("given questions and axes", () => {
    it("counts both", () => {
      expect(describeDelete(2, 1)).toBe(
        "Ma 2 pytania. Należy do niej 1 oś. Pytania i osie zostaną, ale bez kategorii - wybierzesz im nową.",
      );
    });
  });

  describe("given an empty category", () => {
    it("says so", () => {
      expect(describeDelete(0, 0)).toBe("Nie ma w niej pytań ani osi.");
    });
  });
});
