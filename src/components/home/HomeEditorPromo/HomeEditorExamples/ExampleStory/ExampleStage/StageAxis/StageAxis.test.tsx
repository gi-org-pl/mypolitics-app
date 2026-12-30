import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StageAxis } from "./StageAxis";

const renderAxis = (endId: string) =>
  renderWithI18n(
    <StageAxis
      stage={{ kind: "axis", startId: "gory", endId }}
      orientations={[
        createOrientation("gory", "Górołaz"),
        createOrientation("plaza", "Plażowicz"),
      ]}
    />,
  );

describe("<StageAxis />", () => {
  it("names both sides over the axis, which carries no numbers", () => {
    renderAxis("plaza");

    expect(screen.getByText("Górołaz")).toBeInTheDocument();
    expect(screen.getByText("Plażowicz")).toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  describe("given a side the quiz does not have", () => {
    it("draws nothing", () => {
      const { container } = renderAxis("morze");

      expect(container).toBeEmptyDOMElement();
    });
  });
});
