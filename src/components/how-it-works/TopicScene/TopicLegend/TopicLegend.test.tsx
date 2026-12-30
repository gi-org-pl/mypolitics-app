import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TopicLegend } from "./TopicLegend";

describe("<TopicLegend />", () => {
  it("puts each name over its part of the bars, and marks the picked topic", () => {
    render(
      <TopicLegend
        topics={[
          { id: "place", name: "Miejsce", room: 60, value: 10 },
          { id: "pace", name: "Tempo", room: 40, value: 20 },
        ]}
        pickedId="pace"
      />,
    );

    expect(screen.getByText("Miejsce")).toHaveStyle({ width: "60%" });
    expect(screen.getByText("Miejsce")).toHaveAttribute("data-picked", "false");
    expect(screen.getByText("Tempo")).toHaveAttribute("data-picked", "true");
  });
});
