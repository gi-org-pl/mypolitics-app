import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MOVE_CLASS_NAME } from "@/constants/motion";
import type { NolanPosition } from "@/types/results";
import { TakerDot } from "./TakerDot";

const at = (x: number, y: number) => ({ x, y }) as NolanPosition;

const getPoint = (testId: string) => {
  const element = screen.getByTestId(testId);

  return [
    element.style.getPropertyValue("--nolan-x"),
    element.style.getPropertyValue("--nolan-y"),
  ];
};

describe("<TakerDot />", () => {
  it("renders the dot and its halo at the position", () => {
    render(<TakerDot position={at(-0.54, -0.34)} />);

    expect(getPoint("nolan-chart-dot")).toEqual(["23%", "67%"]);
    expect(getPoint("nolan-chart-halo")).toEqual(["23%", "67%"]);
    expect(screen.getByTestId("nolan-chart-dot")).toHaveClass(
      "left-(--nolan-x)",
      "top-(--nolan-y)",
      "-translate-1/2",
      "size-6",
    );
  });

  describe.each([
    ["top left", -1, 1, "0%", "0%"],
    ["top right", 1, 1, "100%", "0%"],
    ["bottom left", -1, -1, "0%", "100%"],
    ["bottom right", 1, -1, "100%", "100%"],
    ["right edge", 1, 0, "100%", "50%"],
  ])("given the %s", (_name, x, y, left, top) => {
    it("places the dot exactly, without clamping", () => {
      render(<TakerDot position={at(x, y)} />);

      expect(getPoint("nolan-chart-dot")).toEqual([left, top]);
    });
  });

  it("leaves the dot unclipped and keeps the halo clipped to the map", () => {
    const { container } = render(<TakerDot position={at(1, -1)} />);

    expect(screen.getByTestId("nolan-chart-dot").parentElement).toBe(container);
    expect(screen.getByTestId("nolan-chart-halo").parentElement).toHaveClass(
      "absolute",
      "inset-0",
      "overflow-hidden",
      "rounded-xl",
    );
  });

  describe("given a dark fill under the dot", () => {
    it("rings the dot in white, outside its own border", () => {
      render(<TakerDot position={at(-0.54, -0.34)} isOnDarkFill />);

      expect(screen.getByTestId("nolan-chart-dot")).toHaveClass(
        "ring-2",
        "ring-white",
        "border-2",
        "border-gi-primary",
        "size-6",
      );
    });

    it("leaves the halo as it is", () => {
      render(<TakerDot position={at(-0.54, -0.34)} isOnDarkFill />);

      expect(screen.getByTestId("nolan-chart-halo")).not.toHaveClass(
        "ring-2",
        "ring-white",
      );
    });
  });

  describe("given any other fill", () => {
    it.each([undefined, false])(
      "draws the dot without a ring for %j",
      (isOnDarkFill) => {
        render(
          <TakerDot position={at(-0.54, -0.34)} isOnDarkFill={isOnDarkFill} />,
        );

        expect(screen.getByTestId("nolan-chart-dot")).not.toHaveClass(
          "ring-2",
          "ring-white",
        );
      },
    );
  });

  describe("given that the map draws a region in place of the halo", () => {
    it("draws the dot without the halo", () => {
      render(<TakerDot position={at(0, 0)} hasHalo={false} />);

      expect(screen.getByTestId("nolan-chart-dot")).toBeInTheDocument();
      expect(screen.queryByTestId("nolan-chart-halo")).not.toBeInTheDocument();
    });
  });

  it("draws the dot above the halo", () => {
    render(<TakerDot position={at(0, 0)} />);

    expect(
      screen
        .getByTestId("nolan-chart-halo")
        .compareDocumentPosition(screen.getByTestId("nolan-chart-dot")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  describe("when the position changes", () => {
    it("moves the dot and its halo there, and fades them in when they appear", () => {
      render(<TakerDot position={at(0, 0)} />);

      for (const testId of ["nolan-chart-dot", "nolan-chart-halo"]) {
        expect(screen.getByTestId(testId)).toHaveClass(
          ...MOVE_CLASS_NAME.split(" "),
        );
      }
    });
  });

  describe("given a layer", () => {
    it("draws the halo alone, or the dot alone where the layout put it", () => {
      const { rerender } = render(
        <TakerDot position={{ x: 0, y: 0 }} layer="halo" />,
      );

      expect(screen.getByTestId("nolan-chart-halo")).toBeInTheDocument();
      expect(screen.queryByTestId("nolan-chart-dot")).toBeNull();

      rerender(
        <TakerDot
          position={{ x: 0, y: 0 }}
          dotPosition={{ x: -0.5, y: 0 }}
          layer="marker"
        />,
      );

      expect(screen.queryByTestId("nolan-chart-halo")).toBeNull();
      expect(
        screen
          .getByTestId("nolan-chart-dot")
          .style.getPropertyValue("--nolan-x"),
      ).toBe("25%");
    });
  });
});
