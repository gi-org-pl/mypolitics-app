import { act, fireEvent, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleAxesField } from "./ModuleAxesField";

const AXES = [
  { id: "t", name: "Transport" },
  { id: "b", name: "Budżet" },
  { id: "n", name: "" },
];

const openAdd = () =>
  fireEvent.keyDown(screen.getByRole("button", { name: "Dodaj oś" }), {
    key: "Enter",
  });

describe("<ModuleAxesField />", () => {
  describe("given a module that shows two axes", () => {
    it("lists them in the module's order, each with a cross", () => {
      renderWithI18n(
        <ModuleAxesField axes={AXES} ids={["b", "t"]} onChange={vi.fn()} />,
      );

      expect(
        screen.getAllByRole("listitem").map(({ textContent }) => textContent),
      ).toEqual(["Budżet", "Transport"]);
      expect(screen.getByRole("group", { name: "Osie" })).toBeTruthy();
    });

    it("offers the other axes under 'Dodaj oś'", () => {
      renderWithI18n(
        <ModuleAxesField axes={AXES} ids={["b", "t"]} onChange={vi.fn()} />,
      );

      openAdd();

      expect(
        screen.getAllByRole("menuitem").map(({ textContent }) => textContent),
      ).toEqual(["Oś bez nazwy"]);
    });
  });

  describe("given an id the quiz has no axis for", () => {
    it("leaves that id out of the list", () => {
      renderWithI18n(
        <ModuleAxesField axes={AXES} ids={["gone", "t"]} onChange={vi.fn()} />,
      );

      expect(screen.getAllByRole("listitem")).toHaveLength(1);
    });
  });

  describe("when a cross is pressed", () => {
    it("hands on the list without that axis", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <ModuleAxesField axes={AXES} ids={["b", "t"]} onChange={onChange} />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Usuń oś z modułu: Budżet" }),
      );

      expect(onChange).toHaveBeenCalledWith(["t"]);
    });
  });

  describe("when another axis is picked", () => {
    it("hands on the list with it added at the end", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <ModuleAxesField axes={AXES} ids={["b"]} onChange={onChange} />,
      );
      openAdd();
      fireEvent.click(screen.getByRole("menuitem", { name: "Transport" }));

      expect(onChange).toHaveBeenCalledWith(["b", "t"]);
    });
  });

  describe("given a module that shows no axis", () => {
    it("shows no list, only the add row", () => {
      renderWithI18n(
        <ModuleAxesField axes={AXES} ids={[]} onChange={vi.fn()} />,
      );

      expect(screen.queryByRole("list")).toBeNull();
      expect(screen.getByRole("button", { name: "Dodaj oś" })).toBeTruthy();
    });
  });

  describe("given a module that shows every axis", () => {
    it("takes the add row away", () => {
      renderWithI18n(
        <ModuleAxesField
          axes={AXES}
          ids={["t", "b", "n"]}
          onChange={vi.fn()}
        />,
      );

      expect(screen.queryByRole("button", { name: "Dodaj oś" })).toBeNull();
      expect(screen.getAllByRole("listitem")[2].textContent).toContain(
        "Oś bez nazwy",
      );
    });
  });

  describe("when an axis is taken out", () => {
    const Field = () => {
      const [ids, setIds] = useState(["b", "t"]);

      return <ModuleAxesField axes={AXES} ids={ids} onChange={setIds} />;
    };

    const takeOut = (name: string) => {
      const button = screen.getByRole("button", {
        name: `Usuń oś z modułu: ${name}`,
      });

      act(() => button.focus());
      fireEvent.click(button);
    };

    it("moves the focus to the cross beside it, and to the add row after the last one", () => {
      renderWithI18n(<Field />);

      takeOut("Budżet");
      expect(
        screen.getByRole("button", { name: "Usuń oś z modułu: Transport" }),
      ).toHaveFocus();

      takeOut("Transport");
      expect(screen.getByRole("button", { name: "Dodaj oś" })).toHaveFocus();
    });
  });
});
