import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ImageDropProps } from "@/components/editor/ImageDrop/ImageDrop.types";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QUIZ_IMAGE_FIELDS } from "../BasicsImages.constants";
import { BasicsImageField } from "./BasicsImageField";

const drops = vi.hoisted(() => [] as ImageDropProps[]);
const image = vi.hoisted(() => ({
  previewUrl: "blob:logo",
  choose: vi.fn(),
  remove: vi.fn(),
}));

vi.mock("@/components/editor/ImageDrop/ImageDrop", () => ({
  ImageDrop: (props: ImageDropProps) => {
    drops.push(props);
    return <span>{props.label}</span>;
  },
}));

vi.mock("./utils/useQuizImage", () => ({ useQuizImage: () => image }));

describe("<BasicsImageField />", () => {
  describe("given the logo", () => {
    it("draws its drop field with its rules, its image and what choosing and removing do", () => {
      renderWithI18n(<BasicsImageField field={QUIZ_IMAGE_FIELDS[1]} />);

      expect(screen.getByText("Logo (opcjonalnie)")).toBeVisible();
      expect(drops.at(-1)).toMatchObject({
        shape: "square",
        requirements: "SVG lub PNG · 512 × 512 px",
        rules: { width: 512, height: 512 },
        previewUrl: "blob:logo",
        onFile: image.choose,
        onRemove: image.remove,
      });
    });
  });
});
