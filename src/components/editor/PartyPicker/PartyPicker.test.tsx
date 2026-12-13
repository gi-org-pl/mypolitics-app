import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PARTY_ASSETS } from "@/utils/asset-library/libraryAssets.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartyPicker } from "./PartyPicker";
import type { PartyPickerProps } from "./PartyPicker.types";

const renderPicker = (props: Partial<PartyPickerProps> = {}) => {
  const onChange = vi.fn();
  const onRetry = vi.fn();

  renderWithI18n(
    <PartyPicker
      name="Prawo i Sprawiedliwość"
      parties={{ status: "ready", assets: PARTY_ASSETS }}
      onChange={onChange}
      onRetry={onRetry}
      {...props}
    />,
  );

  return { onChange, onRetry };
};

const search = () => screen.getByRole("searchbox", { name: "Szukaj partii" });
const allParties = () =>
  within(screen.getByRole("group", { name: "Partie" }))
    .getAllByRole("button")
    .map((tile) => tile.getAttribute("title"));

describe("<PartyPicker />", () => {
  describe("given the parties of the library", () => {
    it("suggests the parties that fit the name, then shows every party by name", () => {
      renderPicker();

      expect(
        within(
          screen.getByRole("group", {
            name: "Pasujące do nazwy „Prawo i Sprawiedliwość”",
          }),
        ).getByRole("button", { name: "Prawo i Sprawiedliwość" }),
      ).toBeInTheDocument();
      expect(allParties()).toEqual([
        "Koalicja Obywatelska",
        "Nowa Lewica",
        "Partia Razem",
        "Polska 2050",
        "Prawo i Sprawiedliwość",
      ]);
    });

    it("narrows them by the search, and hides the suggestions meanwhile", () => {
      renderPicker();

      fireEvent.change(search(), { target: { value: "razem" } });

      expect(allParties()).toEqual(["Partia Razem"]);
      expect(
        screen.queryByRole("group", { name: /Pasujące do nazwy/ }),
      ).not.toBeInTheDocument();
    });

    it("says when nothing matches the search", () => {
      renderPicker();

      fireEvent.change(search(), { target: { value: "zieloni" } });

      expect(
        screen.getByText("Żadna partia nie pasuje do „zieloni”."),
      ).toBeInTheDocument();
    });

    it("gives the party clicked", () => {
      const { onChange } = renderPicker();

      fireEvent.click(
        within(screen.getByRole("group", { name: "Partie" })).getByRole(
          "button",
          { name: "Partia Razem" },
        ),
      );

      expect(onChange).toHaveBeenCalledWith(PARTY_ASSETS[2]);
    });

    it("marks the chosen party and the parties of other orientations", () => {
      renderPicker({
        name: "",
        value: PARTY_ASSETS[0].url,
        usedParties: ["party-razem"],
      });

      expect(
        screen.getByRole("button", { name: "Koalicja Obywatelska" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        screen.getByRole("button", {
          name: "Partia Razem (ma ją inna orientacja)",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given a problem from the form", () => {
    it("shows it under the search, which has the form's id", () => {
      renderPicker({ searchId: "form-party", errorText: "Wybierz partię." });

      expect(search()).toHaveAttribute("id", "form-party");
      expect(screen.getByText("Wybierz partię.")).toBeInTheDocument();
    });
  });

  describe("while the parties are read", () => {
    it("says so", () => {
      renderPicker({ parties: { status: "loading" } });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie partii…",
      );
      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });
  });

  describe("given parties that cannot be read", () => {
    it("says so and tries again on request", () => {
      const { onRetry } = renderPicker({ parties: { status: "failed" } });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wczytać partii.",
      );
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalled();
    });
  });
});
