import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CountedList } from "./CountedList";

describe("<CountedList />", () => {
  it("is a list named by its heading", () => {
    render(<CountedList title="Liczy się" icon="x.svg" items={["A", "B"]} />);

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Liczy się",
    );
    expect(screen.getByRole("list", { name: "Liczy się" })).toHaveTextContent(
      "AB",
    );
  });
});
