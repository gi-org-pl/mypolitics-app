import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QUIZ_IMAGE_FIELDS } from "../BasicsImages.constants";
import { BasicsImageUrlField } from "./BasicsImageUrlField";

const LOGO = QUIZ_IMAGE_FIELDS[1];
const ADDRESS = "https://cdn.example.com/logo.svg";
const ASSET_ID = "00000000-0000-4000-8000-000000000301";

const withAsset = (uri: string): QuizDraft => ({
  ...createTestDraft(),
  config: [{ key: "image.logo", value: ASSET_ID }],
  assets: [{ id: ASSET_ID, mime: "image/png", width: 512, height: 512, uri }],
});

const setup = (draft: QuizDraft = createTestDraft()) => {
  const onChange = vi.fn();

  renderWithI18n(
    <EditorDraftScene draft={draft} onChange={onChange}>
      <BasicsImageUrlField field={LOGO} />
    </EditorDraftScene>,
  );

  return {
    onChange,
    input: screen.getByRole("textbox", { name: "Logo (opcjonalnie)" }),
  };
};

const setupBanner = () => {
  const onChange = vi.fn();

  renderWithI18n(
    <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
      <BasicsImageUrlField field={QUIZ_IMAGE_FIELDS[0]} />
    </EditorDraftScene>,
  );

  return { onChange };
};

describe("<BasicsImageUrlField />", () => {
  describe("given a quiz without the logo", () => {
    it("shows an empty address field and no image", () => {
      const { input } = setup();

      expect(input).toHaveValue("");
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("when an https address is typed", () => {
    it("shows the image, and keeps it in the draft once it has loaded", () => {
      const { input, onChange } = setup();

      fireEvent.change(input, { target: { value: ADDRESS } });

      expect(
        screen.getByRole("img", { name: "Logo (opcjonalnie)" }),
      ).toHaveAttribute("src", ADDRESS);
      expect(onChange).not.toHaveBeenCalled();

      fireEvent.load(screen.getByRole("img"));

      const draft: QuizDraft = onChange.mock.lastCall?.[0];

      expect(draft.assets).toEqual([
        expect.objectContaining({ uri: ADDRESS, width: 1, height: 1 }),
      ]);
      expect(draft.config).toEqual([
        { key: "image.logo", value: draft.assets[0].id },
      ]);
    });
  });

  describe("when the address does not start with https", () => {
    it("says so, shows no image and keeps nothing", () => {
      const { input, onChange } = setup();

      fireEvent.change(input, {
        target: { value: "http://cdn.example.com/logo.png" },
      });

      expect(
        screen.getByText("Adres musi zaczynać się od https://"),
      ).toBeVisible();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("when the logo is typed as a file that is not an SVG", () => {
    it("says that the logo has to be an SVG, shows no image and keeps nothing", () => {
      const { input, onChange } = setup();

      fireEvent.change(input, {
        target: { value: "https://cdn.example.com/logo.png" },
      });

      expect(screen.getByText("Logo musi być plikiem SVG")).toBeVisible();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("takes a logo that was an SVG away when the address becomes another file", () => {
      const { input, onChange } = setup(withAsset(ADDRESS));

      fireEvent.change(input, {
        target: { value: "https://cdn.example.com/logo.webp" },
      });

      expect(screen.getByText("Logo musi być plikiem SVG")).toBeVisible();
      expect(onChange).toHaveBeenCalledOnce();
    });
  });

  describe("when the banner is typed as a file that is not an SVG", () => {
    it("takes it: only the logo has to be a vector file", () => {
      const { onChange } = setupBanner();

      fireEvent.change(
        screen.getByRole("textbox", { name: "Baner (opcjonalnie)" }),
        {
          target: { value: "https://cdn.example.com/banner.png" },
        },
      );

      expect(
        screen.queryByText("Logo musi być plikiem SVG"),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("img")).toBeVisible();
      fireEvent.load(screen.getByRole("img"));
      expect(onChange).toHaveBeenCalled();
    });
  });

  describe("when the address shows no image", () => {
    it("says so and takes the image away", () => {
      const { input, onChange } = setup(withAsset(ADDRESS));

      fireEvent.change(input, {
        target: { value: "https://cdn.example.com/missing.svg" },
      });
      fireEvent.error(screen.getByRole("img"));

      expect(
        screen.getByText("Nie udało się wczytać obrazu z tego adresu"),
      ).toBeVisible();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(onChange.mock.lastCall?.[0].assets).toEqual([]);
      expect(onChange.mock.lastCall?.[0].config).toEqual([]);
    });
  });

  describe("given a logo that already has an address", () => {
    it("shows the address and the image, and clearing the field removes the image", () => {
      const { input, onChange } = setup(withAsset(ADDRESS));

      expect(input).toHaveValue(ADDRESS);
      expect(screen.getByRole("img")).toHaveAttribute("src", ADDRESS);

      fireEvent.change(input, { target: { value: "" } });

      expect(onChange.mock.lastCall?.[0].assets).toEqual([]);
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given a file that an older draft kept in the browser", () => {
    it("leaves the field empty and says the file was not sent", () => {
      const { input } = setup(withAsset("local:logo"));

      expect(input).toHaveValue("");
      expect(screen.getByText("Plik nie został wysłany")).toBeVisible();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });
});
