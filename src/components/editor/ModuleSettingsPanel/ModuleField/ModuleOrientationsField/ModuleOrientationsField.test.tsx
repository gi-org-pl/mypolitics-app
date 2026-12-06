import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { OrientationGroup } from "@/types/orientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleOrientationsField } from "./ModuleOrientationsField";

// The compact slot of the field opens the picker from every avatar and never
// removes by itself; a button beside the real slot calls the remove the
// field hands it, so that what the field does with it is checked.
vi.mock("@/components/shared/OrientationSlot/OrientationSlot", async (load) => {
  const actual =
    await load<
      typeof import("@/components/shared/OrientationSlot/OrientationSlot")
    >();

  return {
    OrientationSlot: (
      props: React.ComponentProps<typeof actual.OrientationSlot>,
    ) => (
      <>
        <actual.OrientationSlot {...props} />
        <button type="button" onClick={() => props.onRemove("a")}>
          remove a
        </button>
      </>
    ),
  };
});

const GROUPS: OrientationGroup[] = [
  {
    id: "idea",
    label: "Idee",
    orientations: [
      { id: "a", name: "Zieleń w mieście" },
      { id: "b", name: "Wolny rynek" },
    ],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [{ id: "c", name: "Miasto pieszych" }],
  },
];

const renderField = (
  props: Partial<React.ComponentProps<typeof ModuleOrientationsField>> = {},
) => {
  const onChange = vi.fn();

  renderWithI18n(
    <ModuleOrientationsField
      label="Orientacje"
      groups={GROUPS}
      ids={[]}
      isPhone={false}
      onChange={onChange}
      {...props}
    />,
  );

  return onChange;
};

const openKinds = () =>
  fireEvent.keyDown(screen.getByRole("button", { name: "Orientacje" }), {
    key: "Enter",
  });

describe("<ModuleOrientationsField />", () => {
  describe("given the label of the module's orientations", () => {
    it("names the field and the add button by it", () => {
      renderField({ label: "Archetypy" });

      expect(screen.getByText("Archetypy")).toBeTruthy();
      expect(
        screen.getByRole("button", { name: "Dodaj orientację: Archetypy" }),
      ).toBeTruthy();
    });
  });

  describe("given every orientation of one kind", () => {
    it("shows that kind in the select and the orientations as avatars", () => {
      renderField({ ids: ["b", "a"] });

      expect(screen.getByText("Idee")).toBeTruthy();
      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(2);
    });
  });

  describe("given a pick of its own", () => {
    it("says the orientations are picked one by one", () => {
      renderField({ ids: ["a"] });

      expect(screen.getByText("Wybrane pojedynczo")).toBeTruthy();
    });
  });

  describe("given an id that no orientation has", () => {
    it("leaves it out of the avatars", () => {
      renderField({ ids: ["gone", "a"] });

      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(1);
    });
  });

  describe("given no orientations", () => {
    it("asks for a kind", () => {
      renderField();

      expect(screen.getByText("Wybierz rodzaj")).toBeTruthy();
    });
  });

  describe("when a kind is picked", () => {
    it("hands on every orientation of that kind", () => {
      const onChange = renderField();

      openKinds();
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Idee" }));

      expect(onChange).toHaveBeenCalledWith(["a", "b"]);
    });
  });

  describe("when the plus is pressed", () => {
    it("opens the picker with the module's orientations ticked", () => {
      renderField({ ids: ["a"] });

      fireEvent.click(
        screen.getByRole("button", { name: "Dodaj orientację: Orientacje" }),
      );

      expect(screen.getByText("Dodaj do")).toBeTruthy();
      expect(
        screen
          .getByRole("checkbox", { name: "Zieleń w mieście" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });

  describe("when the picker is done", () => {
    it("hands on the picked orientations and closes", () => {
      const onChange = renderField({ ids: ["a"] });

      fireEvent.click(
        screen.getByRole("button", { name: "Dodaj orientację: Orientacje" }),
      );
      fireEvent.click(
        screen.getByRole("checkbox", { name: "Miasto pieszych" }),
      );
      fireEvent.click(screen.getByRole("button", { name: /^Gotowe/ }));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect([...onChange.mock.calls[0][0]].sort()).toEqual(["a", "c"]);
      expect(screen.queryByText("Dodaj do")).toBeNull();
    });
  });

  describe("when the picker is closed without being done", () => {
    it("hands on nothing and closes", () => {
      const onChange = renderField();

      fireEvent.click(
        screen.getByRole("button", { name: "Dodaj orientację: Orientacje" }),
      );
      fireEvent.keyDown(screen.getByText("Dodaj do"), { key: "Escape" });

      expect(onChange).not.toHaveBeenCalled();
      expect(screen.queryByText("Dodaj do")).toBeNull();
    });
  });

  describe("given a phone", () => {
    it("opens the picker as a sheet over a dimmed page", () => {
      renderField({ isPhone: true });

      fireEvent.click(
        screen.getByRole("button", { name: "Dodaj orientację: Orientacje" }),
      );

      expect(screen.getByTestId("orientation-picker-backdrop")).toBeTruthy();
    });
  });

  describe("when the slot removes an orientation", () => {
    it("hands on the module's list without it", () => {
      const onChange = renderField({ ids: ["a", "b"] });

      fireEvent.click(screen.getByRole("button", { name: "remove a" }));

      expect(onChange).toHaveBeenCalledWith(["b"]);
    });
  });
});
