import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AddModuleHeaderDrawing } from "./AddModuleHeaderDrawing";

describe("<AddModuleHeaderDrawing />", () => {
  it("draws the band with an empty ring and two lines, and no text", () => {
    render(<AddModuleHeaderDrawing />);

    const drawing = screen.getByTestId("add-module-header-drawing");

    expect(drawing.querySelector(".rounded-full.border-6")).not.toBeNull();
    expect(drawing.querySelectorAll(".h-4, .h-3")).toHaveLength(2);
    expect(drawing).toHaveTextContent("");
  });
});
