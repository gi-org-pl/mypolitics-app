import { act, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizSlugs } from "./AdminQuizSlugs";

const renderSlugs = (
  props: Partial<Parameters<typeof AdminQuizSlugs>[0]> = {},
) => {
  const onChange = vi.fn(async () => true);

  renderWithI18n(
    <AdminQuizSlugs
      title="Jak oszczędzać wodę w mieście?"
      slugs={["woda", "deszczowka", "retencja"]}
      isSaving={false}
      onChange={onChange}
      {...props}
    />,
  );

  return { onChange, section: screen.getByRole("region", { name: "Adresy" }) };
};

describe("<AdminQuizSlugs />", () => {
  describe("given the slugs of a quiz", () => {
    it("lists their paths under the heading, the first as the main one, and proposes nothing", () => {
      const { section } = renderSlugs();
      const rows = within(section).getAllByRole("listitem");

      expect(rows.map((row) => row.textContent)).toEqual([
        expect.stringContaining("/quizzes/woda"),
        expect.stringContaining("/quizzes/deszczowka"),
        expect.stringContaining("/quizzes/retencja"),
      ]);
      expect(rows[0]).toHaveTextContent("główny");
      expect(
        within(section).getByRole("textbox", { name: "Nowy adres" }),
      ).toHaveValue("");
    });
  });

  describe("given a quiz without slugs", () => {
    it("lists nothing, leaves the field empty and offers the title as a slug to add", () => {
      const { section } = renderSlugs({ slugs: [] });

      expect(within(section).queryByRole("list")).toBeNull();
      expect(
        within(section).getByRole("textbox", { name: "Nowy adres" }),
      ).toHaveValue("");
      expect(
        within(section).getByRole("button", {
          name: "Dodaj adres: /quizzes/jak-oszczedzac-wode-w-miescie",
        }),
      ).toBeEnabled();
    });

    it("offers nothing when the title gives no valid address", () => {
      renderSlugs({ slugs: [], title: "???" });

      expect(
        screen.queryByRole("button", { name: /^Dodaj adres: / }),
      ).toBeNull();
    });

    it("saves the offered address with one press and focuses the section", async () => {
      const { onChange, section } = renderSlugs({ slugs: [] });

      await act(async () =>
        fireEvent.click(
          screen.getByRole("button", {
            name: "Dodaj adres: /quizzes/jak-oszczedzac-wode-w-miescie",
          }),
        ),
      );

      expect(onChange).toHaveBeenCalledWith(["jak-oszczedzac-wode-w-miescie"]);
      expect(section).toHaveFocus();
    });

    it("keeps the focus where it is when the save is refused", async () => {
      const { section } = renderSlugs({
        slugs: [],
        onChange: vi.fn(async () => false),
      });
      const offer = screen.getByRole("button", { name: /^Dodaj adres: / });

      offer.focus();
      await act(async () => fireEvent.click(offer));

      expect(section).not.toHaveFocus();
    });

    it("fades the offer while a save runs", () => {
      renderSlugs({ slugs: [], isSaving: true });

      expect(
        screen.getByRole("button", { name: /^Dodaj adres: / }),
      ).toBeDisabled();
    });
  });

  describe("when another address is made the main one", () => {
    it("saves it first, the others in their order, and focuses the section", () => {
      const { onChange, section } = renderSlugs();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Ustaw jako główny: /quizzes/retencja",
        }),
      );

      expect(onChange).toHaveBeenCalledWith(["retencja", "woda", "deszczowka"]);
      expect(section).toHaveFocus();
    });
  });

  describe("when an address is removed", () => {
    it("saves the list without it and focuses the section", () => {
      const { onChange, section } = renderSlugs();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń: /quizzes/woda" }),
      );

      expect(onChange).toHaveBeenCalledWith(["deszczowka", "retencja"]);
      expect(section).toHaveFocus();
    });
  });

  describe("when an address is added", () => {
    it("saves it at the end of the list", async () => {
      const { onChange } = renderSlugs();

      fireEvent.change(screen.getByRole("textbox", { name: "Nowy adres" }), {
        target: { value: "oszczedzanie-wody" },
      });
      await act(async () =>
        fireEvent.click(screen.getByRole("button", { name: "Dodaj adres" })),
      );

      expect(onChange).toHaveBeenCalledWith([
        "woda",
        "deszczowka",
        "retencja",
        "oszczedzanie-wody",
      ]);
    });
  });

  describe("given a save the API refused", () => {
    it("says why", () => {
      renderSlugs({ failure: { kind: "taken", slugs: ["woda"] } });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Inny quiz ma już ten adres: /quizzes/woda. Wybierz inny.",
      );
    });
  });
});
