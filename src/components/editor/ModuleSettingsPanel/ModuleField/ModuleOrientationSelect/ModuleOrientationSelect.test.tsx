import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { OrientationGroup } from "@/types/orientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleOrientationSelect } from "./ModuleOrientationSelect";

const GROUPS: OrientationGroup[] = [
  {
    id: "idea",
    label: "Idee",
    orientations: [
      { id: "a", name: "Zieleń w mieście", color: "#3E9B5B" },
      { id: "b", name: "Wolny rynek" },
    ],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [{ id: "c", name: "Miasto pieszych" }],
  },
];

const open = () =>
  fireEvent.keyDown(screen.getByRole("button", { name: /Orientacja/ }), {
    key: "Enter",
  });

describe("<ModuleOrientationSelect />", () => {
  describe("given an orientation the module shows", () => {
    it("shows its name with its avatar", () => {
      renderWithI18n(
        <ModuleOrientationSelect groups={GROUPS} id="b" onChange={vi.fn()} />,
      );

      expect(screen.getByText("Wolny rynek")).toBeTruthy();
      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(1);
    });
  });

  describe("given no orientation yet", () => {
    it("asks to choose one", () => {
      renderWithI18n(
        <ModuleOrientationSelect groups={GROUPS} onChange={vi.fn()} />,
      );

      expect(screen.getByText("Wybierz orientację")).toBeTruthy();
    });
  });

  describe("when it is opened", () => {
    it("lists the orientations of every kind, the shown one selected", () => {
      renderWithI18n(
        <ModuleOrientationSelect groups={GROUPS} id="c" onChange={vi.fn()} />,
      );

      open();

      const items = screen.getAllByRole("menuitemradio");

      expect(items.map(({ textContent }) => textContent)).toEqual([
        "Zieleń w mieście",
        "Wolny rynek",
        "Miasto pieszych",
      ]);
      expect(items.map((item) => item.getAttribute("aria-checked"))).toEqual([
        "false",
        "false",
        "true",
      ]);
    });
  });

  describe("when an orientation is picked", () => {
    it("hands its id on", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <ModuleOrientationSelect groups={GROUPS} onChange={onChange} />,
      );
      open();
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Wolny rynek" }),
      );

      expect(onChange).toHaveBeenCalledWith("b");
    });
  });
});
