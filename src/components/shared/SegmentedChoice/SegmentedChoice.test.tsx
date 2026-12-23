import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SegmentedChoice } from "./SegmentedChoice";

const OPTIONS = [
  { id: "a", label: "Lewa" },
  { id: "b", label: "Prawa" },
];

const setup = (value?: string, look?: "filled" | "raised") => {
  const onChange = vi.fn();

  render(
    <>
      <span id="name">Strona</span>
      <SegmentedChoice
        labelledBy="name"
        options={OPTIONS}
        value={value}
        onChange={onChange}
        look={look}
      />
    </>,
  );

  return onChange;
};

describe("<SegmentedChoice />", () => {
  describe("given the raised look", () => {
    it("lifts the chosen segment in white and greys the other", () => {
      setup("b", "raised");

      expect(screen.getByText("Prawa").className).toContain("bg-white");
      expect(screen.getByText("Lewa").className).toContain(
        "text-gi-primary/60",
      );
    });
  });

  describe("given a chosen option", () => {
    it("is a named radio group with that radio checked and its segment filled", () => {
      setup("b");

      expect(screen.getByRole("radiogroup", { name: "Strona" })).toBeTruthy();
      expect(
        screen
          .getByRole("radio", { name: "Prawa" })
          .getAttribute("aria-checked"),
      ).toBe("true");
      expect(screen.getByText("Prawa").className).toContain("bg-gi-primary");
      expect(screen.getByText("Lewa").className).not.toContain("bg-gi-primary");
    });
  });

  describe("given a value that is none of the options", () => {
    it("checks nothing", () => {
      setup();

      expect(
        screen
          .getAllByRole("radio")
          .every((radio) => radio.getAttribute("aria-checked") === "false"),
      ).toBe(true);
    });
  });

  describe("when a segment is pressed", () => {
    it("hands its option on", () => {
      const onChange = setup("a");

      fireEvent.click(screen.getByRole("radio", { name: "Prawa" }));

      expect(onChange).toHaveBeenCalledWith("b");
    });
  });

  describe("given it is disabled", () => {
    it("shows the value and takes no other", () => {
      const onChange = vi.fn();

      render(
        <>
          <span id="name">Strona</span>
          <SegmentedChoice
            labelledBy="name"
            options={OPTIONS}
            value="a"
            onChange={onChange}
            isDisabled
          />
        </>,
      );
      fireEvent.click(screen.getByRole("radio", { name: "Prawa" }));

      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByRole("radio", { name: "Prawa" })).toBeDisabled();
      expect(screen.getByRole("radiogroup").className).toContain("opacity-50");
    });
  });

  describe("given its last choice is being saved", () => {
    it("takes no other and does not disable the radio that has the focus", () => {
      const onChange = vi.fn();

      render(
        <>
          <span id="name">Strona</span>
          <SegmentedChoice
            labelledBy="name"
            options={OPTIONS}
            value="a"
            onChange={onChange}
            isBusy
          />
        </>,
      );
      fireEvent.click(screen.getByRole("radio", { name: "Prawa" }));

      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByRole("radio", { name: "Lewa" })).toBeEnabled();
      expect(screen.getByRole("radiogroup")).toHaveAttribute(
        "aria-disabled",
        "true",
      );
      expect(screen.getByRole("radiogroup").className).toContain("opacity-50");
    });
  });
});
