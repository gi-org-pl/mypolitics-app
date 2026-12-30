import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TopicSegment } from "./TopicSegment";

describe("<TopicSegment />", () => {
  it("is as wide as the room of the topic, and as full as its points", () => {
    render(
      <TopicSegment
        topic={{ id: "place", name: "Miejsce", room: 60, value: 25 }}
        color="#3f7d58"
        isPale={false}
      />,
    );
    const segment = screen.getByTestId("topic-segment");

    expect(segment).toHaveStyle({ width: "60%" });
    expect(segment.firstElementChild).toHaveStyle({
      width: "25%",
      backgroundColor: "#3f7d58",
    });
  });
});
