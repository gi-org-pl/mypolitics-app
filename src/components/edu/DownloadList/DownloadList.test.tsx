import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DownloadList } from "./DownloadList";

const FILES = [
  {
    id: "guide",
    name: createMessage("Poradnik"),
    format: "PDF" as const,
    sizeBytes: 1024 * 1024,
    url: "https://x/poradnik.pdf",
  },
  {
    id: "poster",
    name: createMessage("Plakat"),
    format: "PDF" as const,
    sizeBytes: 2 * 1024 * 1024,
    url: "https://x/plakat.pdf",
  },
];

describe("<DownloadList />", () => {
  describe("given two uploaded files", () => {
    it("is a section named by its heading, with a link per file in order", () => {
      renderWithI18n(
        <DownloadList heading="Materiały do pobrania" files={FILES} />,
      );

      const section = screen.getByRole("region", {
        name: "Materiały do pobrania",
      });

      expect(
        within(section)
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual(["https://x/poradnik.pdf", "https://x/plakat.pdf"]);
    });
  });

  describe("given no uploaded file", () => {
    it("renders nothing", () => {
      const { container } = renderWithI18n(
        <DownloadList heading="Materiały do pobrania" files={[]} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
