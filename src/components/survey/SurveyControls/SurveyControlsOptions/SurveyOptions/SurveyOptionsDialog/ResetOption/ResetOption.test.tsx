import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResetOption } from "./ResetOption";

// The track is 300 px wide and the knob 40 px, so the knob travels 252 px.
const measure = vi.spyOn(Element.prototype, "getBoundingClientRect");

beforeEach(() => {
  measure.mockImplementation(function (this: Element) {
    return {
      width: this.getAttribute("role") === "slider" ? 40 : 300,
    } as DOMRect;
  });
});

afterEach(() => measure.mockReset());

const getKnob = () =>
  screen.getByRole("slider", { name: "Przesuń, aby zacząć od nowa" });

describe("<ResetOption />", () => {
  it("is a section named for what it does, with the slider that does it", () => {
    renderWithI18n(<ResetOption isDisabled={false} onReset={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Zacznij od nowa" }),
    ).toBeVisible();
    expect(getKnob()).toBeVisible();
  });

  it("resets as soon as the knob reaches the end, with nothing to confirm", () => {
    const onReset = vi.fn();

    renderWithI18n(<ResetOption isDisabled={false} onReset={onReset} />);
    fireEvent.keyDown(getKnob(), { key: "End" });

    expect(onReset).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("resets nothing while there is nothing to reset", () => {
    const onReset = vi.fn();

    renderWithI18n(<ResetOption isDisabled onReset={onReset} />);
    fireEvent.keyDown(getKnob(), { key: "End" });

    expect(onReset).not.toHaveBeenCalled();
    expect(getKnob()).toHaveAttribute("aria-disabled", "true");
  });
});
