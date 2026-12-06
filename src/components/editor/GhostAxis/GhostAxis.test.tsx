import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GhostAxis } from "./GhostAxis";

const tracks = vi.hoisted(() => [] as Record<string, unknown>[]);

vi.mock("../AxisTrack/AxisTrack", () => ({
  AxisTrack: (props: Record<string, unknown>) => {
    tracks.push(props);
    return <span data-testid="track" />;
  },
}));

const setup = () => {
  const onCreate = vi.fn();

  tracks.length = 0;
  renderWithI18n(<GhostAxis orientationGroups={[]} onCreate={onCreate} />);

  return { onCreate, track: tracks.at(-1) ?? {} };
};

describe("<GhostAxis />", () => {
  describe("given the outline at the end of Osie", () => {
    it("draws a dashed title, no type chosen and a dashed track with empty ends", () => {
      const { track } = setup();

      expect(screen.getByRole("group", { name: "Nowa oś" })).toBeTruthy();
      expect(screen.getByLabelText("Tytuł nowej osi")).toBeTruthy();
      expect(
        screen
          .getAllByRole("radio")
          .every((radio) => radio.getAttribute("aria-checked") === "false"),
      ).toBe(true);
      expect(track).toMatchObject({
        axis: { id: "new", kind: "regular", sides: { start: [], end: [] } },
        name: "Nowa oś",
        isOutline: true,
      });
    });
  });

  describe("when a title is typed", () => {
    it("creates an axis with it", () => {
      const { onCreate } = setup();

      fireEvent.change(screen.getByLabelText("Tytuł nowej osi"), {
        target: { value: "Parkowanie" },
      });

      expect(onCreate).toHaveBeenCalledWith({ name: "Parkowanie" });
    });
  });

  describe("when a type is picked", () => {
    it("creates an axis of that type", () => {
      const { onCreate } = setup();

      fireEvent.click(
        screen.getByRole("radio", { name: "Pionowa w kompasie" }),
      );

      expect(onCreate).toHaveBeenCalledWith({ kind: "compass_y" });
    });
  });

  describe("when an orientation is dropped or picked at an end", () => {
    it("creates an axis with it at that end", () => {
      const { onCreate, track } = setup();
      const onSideChange = track.onSideChange as (
        side: string,
        ids: string[],
      ) => void;

      onSideChange("end", ["cyclist"]);
      onSideChange("start", []);

      expect(onCreate).toHaveBeenCalledTimes(1);
      expect(onCreate).toHaveBeenCalledWith({
        side: "end",
        orientationId: "cyclist",
      });
    });
  });
});
