import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AXIS_OTHER_SIDE_COLOR } from "@/constants/axis";
import { SIDE_ARROW_ICONS } from "@/constants/compass";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import type { NolanAxis } from "../../NolanChart.types";
import { NolanRow } from "./NolanRow";

const axis: NolanAxis = {
  name: "Gospodarka",
  start: {
    entry: {
      orientation: {
        id: "left",
        type: "ideology",
        name: "Lewica",
        imageUrl: "https://example.com/left.svg",
        color: "#111111",
      },
      value: 77,
    },
    names: { moderate: "Umiarkowana lewica", extreme: "Skrajna lewica" },
  },
  end: {
    entry: {
      orientation: {
        id: "right",
        type: "ideology",
        name: "Prawica",
        imageUrl: "https://example.com/right.svg",
        color: "#222222",
      },
      value: 23,
    },
    names: { moderate: "Umiarkowana prawica" },
  },
};

const getCapColor = (side: "start" | "end") =>
  screen
    .getByTestId(`universal-axis-cap-${side}`)
    .style.getPropertyValue("--axis-color");

describe("<NolanRow />", () => {
  describe("given a lean past the centre level", () => {
    it("heads the row with the axis name and the pole name", () => {
      renderWithI18n(
        <NolanRow
          axis={axis}
          direction="horizontal"
          coordinate={-0.54}
          lean="start"
        />,
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        "Gospodarka — Umiarkowana lewica",
      );
    });

    it("colours the leaning side and leaves the other neutral", () => {
      const { unmount } = renderWithI18n(
        <NolanRow
          direction="horizontal"
          axis={axis}
          coordinate={-0.54}
          lean="start"
          color="#36db8b"
        />,
      );

      expect(getCapColor("start")).toBe("#36db8b");
      expect(getCapColor("end")).toBe("");

      unmount();
      renderWithI18n(
        <NolanRow
          axis={axis}
          direction="horizontal"
          coordinate={0.54}
          lean="end"
          color="#36db8b"
        />,
      );

      expect(getCapColor("start")).toBe("");
      expect(getCapColor("end")).toBe("#36db8b");
    });
  });

  describe("given a leaning side without a colour", () => {
    it("draws it in the neutral fallback and the other side in a lighter neutral", () => {
      const { unmount } = renderWithI18n(
        <NolanRow
          axis={axis}
          direction="horizontal"
          coordinate={-0.54}
          lean="start"
        />,
      );

      expect(getCapColor("start")).toBe("");
      expect(getCapColor("end")).toBe(AXIS_OTHER_SIDE_COLOR);
      expect(
        screen
          .getByTestId("universal-axis-fill-end")
          .style.getPropertyValue("--axis-color"),
      ).toBe(AXIS_OTHER_SIDE_COLOR);
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveClass(
        "bg-gi-dark-gray",
      );

      unmount();
      renderWithI18n(
        <NolanRow
          axis={axis}
          direction="horizontal"
          coordinate={0.54}
          lean="end"
        />,
      );

      expect(getCapColor("start")).toBe(AXIS_OTHER_SIDE_COLOR);
      expect(getCapColor("end")).toBe("");
    });

    it("keeps both values white", () => {
      renderWithI18n(
        <NolanRow
          axis={axis}
          direction="horizontal"
          coordinate={-0.54}
          lean="start"
        />,
      );

      expect(screen.getByText("77%")).toHaveClass("text-white");
      expect(screen.getByText("23%")).toHaveClass("text-white");
    });
  });

  describe("given a leaning side in a dark colour", () => {
    it("draws the other side in the lighter neutral", () => {
      renderWithI18n(
        <NolanRow
          direction="horizontal"
          axis={axis}
          coordinate={-0.54}
          lean="start"
          color="#192430"
        />,
      );

      expect(getCapColor("start")).toBe("#192430");
      expect(getCapColor("end")).toBe(AXIS_OTHER_SIDE_COLOR);
    });
  });

  describe("given the centre level or no lean", () => {
    it("heads the row with the axis name alone", () => {
      const { unmount } = renderWithI18n(
        <NolanRow
          axis={axis}
          direction="horizontal"
          coordinate={-0.1}
          lean="start"
        />,
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        /^Gospodarka$/,
      );

      unmount();
      renderWithI18n(
        <NolanRow axis={axis} direction="horizontal" color="#36db8b" />,
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        /^Gospodarka$/,
      );
      expect(getCapColor("start")).toBe("");
      expect(getCapColor("end")).toBe("");
    });
  });

  it("draws a double-sided bar with the marker and no labels", () => {
    renderWithI18n(
      <NolanRow
        axis={axis}
        direction="horizontal"
        coordinate={-0.54}
        lean="start"
      />,
    );

    expect(screen.getByTestId("universal-axis-cap-start")).toBeInTheDocument();
    expect(screen.getByTestId("universal-axis-cap-end")).toBeInTheDocument();
    expect(screen.getByTestId("universal-axis-marker")).toBeInTheDocument();
    expect(
      screen.queryByTestId("universal-axis-labels"),
    ).not.toBeInTheDocument();
  });

  describe("given the other side", () => {
    it("carries the comparison at their value for the start pole", () => {
      renderWithI18n(
        <NolanRow
          direction="horizontal"
          axis={axis}
          otherOrientation={{ id: "friend", type: "person", name: "Rafał" }}
          otherValues={{ start: 58, end: 42 }}
        />,
      );

      expect(
        screen.getByRole("img", { name: /Rafał: 58%/ }),
      ).toBeInTheDocument();
    });

    it("carries no comparison without their start value", () => {
      renderWithI18n(
        <NolanRow
          direction="horizontal"
          axis={axis}
          otherOrientation={{ id: "friend", type: "person", name: "Rafał" }}
          otherValues={{ end: 42 }}
        />,
      );

      expect(
        screen.queryByTestId("universal-axis-comparison-image"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the direction of its axis", () => {
    it.each([
      ["horizontal", SIDE_ARROW_ICONS.horizontal],
      ["vertical", SIDE_ARROW_ICONS.vertical],
    ] as const)(
      "draws on the caps of the %s axis the arrows of their sides, not the orientations' icons",
      (direction, icons) => {
        renderWithI18n(
          <NolanRow
            axis={axis}
            direction={direction}
            coordinate={-0.54}
            lean="start"
          />,
        );

        for (const side of ["start", "end"] as const) {
          expect(
            screen
              .getByTestId(`universal-axis-cap-${side}`)
              .querySelector("img"),
          ).toHaveAttribute("src", icons[side]);
        }
        expect(axis.start.entry.orientation.imageUrl).toBe(
          "https://example.com/left.svg",
        );
      },
    );
  });

  describe("when the arrow of a side is pressed", () => {
    it("opens what moves the taker that way, not the card of the orientation", () => {
      renderWithI18n(
        <NolanRow
          axis={{
            ...axis,
            end: {
              ...axis.end,
              entry: {
                ...axis.end.entry,
                orientation: {
                  ...axis.end.entry.orientation,
                  description: "Rynek reguluje się sam.",
                },
              },
            },
          }}
          direction="horizontal"
          coordinate={-0.54}
          lean="start"
        />,
      );

      expect(
        screen.queryByRole("button", { name: "Szczegóły: Prawica" }),
      ).not.toBeInTheDocument();

      fireEvent.click(
        screen.getByRole("button", { name: "Co przesuwa Cię w prawo" }),
      );

      expect(
        screen.getByRole("dialog", { name: "Co przesuwa Cię w prawo" }),
      ).toHaveAccessibleDescription(
        "Po tej stronie osi „Gospodarka” wynik to 23% możliwych punktów.",
      );
      expect(screen.getByText("Prawica")).toBeInTheDocument();
    });

    it("opens the side of the arrow pressed", () => {
      renderWithI18n(
        <NolanRow axis={axis} direction="vertical" coordinate={-0.54} />,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Co przesuwa Cię w dół" }),
      );

      expect(
        screen.getByRole("dialog", { name: "Co przesuwa Cię w dół" }),
      ).toHaveAccessibleDescription(
        "Po tej stronie osi „Gospodarka” wynik to 77% możliwych punktów.",
      );
    });
  });
});
