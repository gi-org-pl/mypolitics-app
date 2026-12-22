import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ShortResultsBranding } from "./ShortResultsBranding";

const getBranding = () => screen.getByTestId("short-results-branding");

describe("<ShortResultsBranding />", () => {
  it.each([true, false])(
    "names the site and the quiz (stacked: %s)",
    (isStacked) => {
      renderWithI18n(
        <ShortResultsBranding
          quizName={"Test\npoglądów"}
          isStacked={isStacked}
        />,
      );

      expect(getBranding()).toHaveTextContent("myPolitics.plTest poglądów");
    },
  );

  it("names the site alone for a quiz without a name", () => {
    renderWithI18n(<ShortResultsBranding quizName="" isStacked={true} />);

    expect(getBranding().textContent).toBe("myPolitics.pl");
    expect(getBranding().children).toHaveLength(1);
  });
});
