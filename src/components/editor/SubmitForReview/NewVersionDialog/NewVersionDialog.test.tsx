import { act, fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { NewVersionResult, VersionTarget } from "@/types/draft-store";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { NewVersionDialog } from "./NewVersionDialog";

const TARGET: VersionTarget = {
  surveyId: "live",
  needsOwner: true,
  publishes: true,
};

const setup = (
  target: VersionTarget = TARGET,
  result: NewVersionResult = {
    ok: true,
    revision: 2,
    surveyId: "v2",
    status: "approved",
  },
) => {
  const onPublish = vi.fn(async () => result);
  const onClose = vi.fn();

  renderWithI18n(
    <NewVersionDialog
      target={target}
      onPublish={onPublish}
      onClose={onClose}
    />,
  );

  return { onPublish, onClose };
};

const reasonField = () => screen.getByRole("textbox", { name: "Uzasadnienie" });

describe("<NewVersionDialog />", () => {
  describe("given a quiz with no owner and a reviewer", () => {
    it("says the admin becomes its author and the version replaces it at once", () => {
      setup();

      expect(screen.getByText("Opublikować nową wersję?")).toBeVisible();
      expect(
        screen.getByText(
          "Zostaniesz autorem tego quizu. Nowa wersja od razu zastąpi opublikowaną, pod tym samym adresem.",
        ),
      ).toBeVisible();
      expect(screen.getByRole("button", { name: "Opublikuj" })).toBeDisabled();
    });

    it("publishes with the reason, then closes", async () => {
      const { onPublish, onClose } = setup();

      fireEvent.change(reasonField(), { target: { value: " Nowe pytania " } });
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));
      });

      expect(onPublish).toHaveBeenCalledWith("Nowe pytania");
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz the admin owns and no reviewer role", () => {
    it("says the version goes to review, and sends it there", () => {
      setup({ surveyId: "live", needsOwner: false, publishes: false });

      expect(
        screen.getByText(
          "Nowa wersja trafi do sprawdzenia. Do tego czasu działa opublikowana.",
        ),
      ).toBeVisible();
      expect(screen.queryByText(/Zostaniesz autorem/)).toBeNull();
      expect(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeVisible();
    });
  });

  describe.each([
    [
      "source-changed",
      "Quiz zmienił się w międzyczasie: nie jest już opublikowany albo ma innego autora.",
    ],
    [
      "languages-changed",
      "Nowa wersja musi mieć te same języki co opublikowany quiz. Zapisz zmiany jako nowy quiz.",
    ],
    ["remote", "Nie udało się. Spróbuj za chwilę."],
  ] as const)("given a refusal (%s)", (error, text) => {
    it("stays open and says why", async () => {
      const { onClose } = setup(TARGET, { ok: false, error });

      fireEvent.change(reasonField(), { target: { value: "Powód" } });
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));
      });

      expect(screen.getByText(text)).toBeVisible();
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe("given a failure after the admin became the quiz's owner", () => {
    it("says the admin is its author now, stops announcing it and asks for the target again", async () => {
      const onFailed = vi.fn();
      const onPublish = vi.fn(async () => ({
        ok: false as const,
        error: "remote" as const,
        ownerAssigned: true as const,
      }));

      renderWithI18n(
        <NewVersionDialog
          target={TARGET}
          onPublish={onPublish}
          onFailed={onFailed}
          onClose={vi.fn()}
        />,
      );
      fireEvent.change(reasonField(), { target: { value: "Powód" } });
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));
      });

      expect(
        screen.getByText(
          "Jesteś już autorem tego quizu. Nie udało się. Spróbuj za chwilę.",
        ),
      ).toBeVisible();
      expect(screen.queryByText(/Zostaniesz autorem/)).toBeNull();
      expect(
        screen.getByText(
          "Nowa wersja od razu zastąpi opublikowaną, pod tym samym adresem.",
        ),
      ).toBeVisible();
      expect(onFailed).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a cancel", () => {
    it("closes without publishing", () => {
      const { onPublish, onClose } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onPublish).not.toHaveBeenCalled();
    });
  });

  describe("given a parent with an inline close callback", () => {
    it("keeps the focus in the reason while it is typed", async () => {
      const user = userEvent.setup();
      renderWithI18n(
        <NewVersionDialog
          target={TARGET}
          onPublish={vi.fn()}
          onClose={() => undefined}
        />,
      );

      await user.click(reasonField());
      await user.keyboard("Nowe pytania");

      expect(reasonField()).toHaveValue("Nowe pytania");
      expect(reasonField()).toHaveFocus();
    });
  });
});
