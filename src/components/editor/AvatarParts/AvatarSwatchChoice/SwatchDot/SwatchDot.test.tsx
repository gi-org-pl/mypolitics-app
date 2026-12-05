import { RadioGroup } from "@gi-org-pl/athena";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SwatchDot } from "./SwatchDot";

const renderDot = (base: string | undefined, isChosen: boolean) =>
  render(
    <RadioGroup aria-label="Kolor włosów" value={isChosen ? "grey" : ""}>
      <SwatchDot swatch="grey" name="Siwy" base={base} isChosen={isChosen} />
    </RadioGroup>,
  );
const dotOf = (name: string) =>
  screen
    .getByRole("radio", { name })
    .closest("label")
    ?.querySelector("span[aria-hidden]") as HTMLElement;

describe("<SwatchDot />", () => {
  describe("given a swatch", () => {
    it("is a radio named by the swatch with a dot of its colour", () => {
      renderDot("#B9B6AE", false);

      expect(
        screen.getByRole("radio", { name: "Siwy" }).closest("label"),
      ).toHaveAttribute("title", "Siwy");
      expect(dotOf("Siwy").style.getPropertyValue("--swatch")).toBe("#B9B6AE");
      expect(dotOf("Siwy").className).toContain("bg-(--swatch)");
    });
  });

  describe("given the chosen swatch", () => {
    it("rings it", () => {
      renderDot("#B9B6AE", true);

      expect(
        screen.getByRole("radio", { name: "Siwy" }).closest("label")?.className,
      ).toContain("border-gi-primary");
    });
  });

  describe("given no colour", () => {
    it("draws an empty dashed dot", () => {
      renderDot(undefined, false);

      expect(dotOf("Siwy").className).toContain("border-dashed");
      expect(dotOf("Siwy").style.getPropertyValue("--swatch")).toBe("");
    });
  });
});
