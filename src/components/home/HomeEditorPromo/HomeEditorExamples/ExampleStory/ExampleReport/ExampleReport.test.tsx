import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HOME_EDITOR_EXAMPLES } from "@/constants/home-editor-examples";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ExampleReport } from "./ExampleReport";

const renderReport = (isShown: boolean) => {
  const { container } = renderWithI18n(
    <ExampleReport
      orientations={[
        createOrientation("plaza", "Plażowicz"),
        createOrientation("gory", "Górołaz"),
      ]}
      people={HOME_EDITOR_EXAMPLES.friends.people}
      isShown={isShown}
    />,
  );

  return container.firstElementChild;
};

describe("<ExampleReport />", () => {
  it("names the report and says that it is prepared on request", () => {
    const report = renderReport(true);

    expect(
      screen.getByText("Raport z zebranych wyników", { selector: "strong" }),
    ).toBeInTheDocument();
    expect(report?.querySelector("p")).toHaveTextContent(
      "Raport z zebranych wyników przygotujemy na życzenie.",
    );
  });

  it("draws the groups from the largest, hidden from assistive technology", () => {
    renderReport(true);

    const [largest, other] = [
      screen.getByText("Górołaz"),
      screen.getByText("Plażowicz"),
    ];

    expect(largest.compareDocumentPosition(other)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(largest.closest("[aria-hidden='true']")).not.toBeNull();
  });

  describe("before the story comes to it", () => {
    it("is not seen, and its text is already there", () => {
      expect(renderReport(false)).toHaveClass("opacity-0");
      expect(
        screen.getByText("Raport z zebranych wyników"),
      ).toBeInTheDocument();
    });
  });
});
