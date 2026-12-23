import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisTrack } from "./AxisTrack";

const ends = vi.hoisted(() => [] as Record<string, unknown>[]);

vi.mock("./AxisEnd/AxisEnd", () => ({
  AxisEnd: (props: Record<string, unknown>) => {
    ends.push(props);
    return <span>{String(props.label)}</span>;
  },
}));

const president = { id: "a", name: "Silny prezydent" };
const residents = { id: "b", name: "Głos mieszkańców" };

const setup = (kind: string, isOutline?: boolean) => {
  const onSideChange = vi.fn();

  ends.length = 0;
  renderWithI18n(
    <AxisTrack
      axis={{
        id: "power",
        kind,
        sides: { start: [president], end: [residents] },
      }}
      name="Kto decyduje?"
      groups={[]}
      isPhone={false}
      isOutline={isOutline}
      onSideChange={onSideChange}
    />,
  );

  return onSideChange;
};

describe("<AxisTrack />", () => {
  describe("given a regular axis", () => {
    it("draws the track and its two single ends, each refusing the orientation of the other", () => {
      const onSideChange = setup("regular");

      expect(screen.getByTestId("axis-track")).toBeTruthy();
      expect(ends.map(({ side }) => side)).toEqual(["start", "end"]);
      expect(ends[0]).toMatchObject({
        label: "Lewa strona",
        targetName: "Kto decyduje? · Lewa strona",
        isSingle: true,
        otherIds: ["b"],
      });
      expect(ends[1]).toMatchObject({ isSingle: true, otherIds: ["a"] });

      (ends[1].onChange as (ids: string[]) => void)(["b", "c"]);

      expect(onSideChange).toHaveBeenCalledWith("end", ["b", "c"]);
    });
  });

  describe("given the vertical axis of a compass", () => {
    it("names its ends Dół and Góra and stacks them", () => {
      setup("compass_y");

      expect(screen.getByText("Dół")).toBeTruthy();
      expect(screen.getByText("Góra")).toBeTruthy();
      expect(ends[0]).toMatchObject({ isSingle: false });
    });
  });

  describe("given a type the table does not know", () => {
    it.each(["radar", "constructor"])(
      "names the ends of %s by their sides",
      (kind) => {
        setup(kind);

        expect(screen.getByText("start")).toBeTruthy();
        expect(ends[0]).toMatchObject({ isSingle: false });
      },
    );
  });

  describe("given the outline axis", () => {
    it("draws the track dashed on white", () => {
      setup("regular", true);

      expect(screen.getByTestId("axis-track").className).toContain(
        "border-dashed",
      );
    });
  });

  describe("given an axis with a track", () => {
    it("draws the track filled", () => {
      setup("regular");

      expect(screen.getByTestId("axis-track").className).toContain("bg-gi-ash");
    });
  });
});
