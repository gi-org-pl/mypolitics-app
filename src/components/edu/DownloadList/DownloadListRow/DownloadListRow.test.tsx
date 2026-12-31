import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DownloadListRow } from "./DownloadListRow";

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

describe("<DownloadListRow />", () => {
  describe("given an uploaded file with its size", () => {
    it("downloads it, named by its name, format and size", () => {
      renderWithI18n(
        <ul>
          <DownloadListRow
            file={{
              id: "guide",
              name: createMessage("Poradnik"),
              format: "PDF",
              sizeBytes: 4.2 * 1024 * 1024,
              url: "https://x/poradnik.pdf",
            }}
          />
        </ul>,
      );

      const link = screen.getByRole("link", { name: /Poradnik/ });

      expect(link).toHaveAttribute("href", "https://x/poradnik.pdf");
      expect(link).toHaveAttribute("download");
      expect(link).toHaveTextContent("PDF, 4,2 MB");

      fireEvent.click(link);

      expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith("guide");
    });
  });

  describe("given a file without its size", () => {
    it("names only its format", () => {
      renderWithI18n(
        <ul>
          <DownloadListRow
            file={{
              id: "poster",
              name: createMessage("Plakat"),
              format: "PDF",
              url: "https://x/plakat.pdf",
            }}
          />
        </ul>,
      );

      expect(screen.getByRole("link")).toHaveTextContent(/PDF$/);
    });
  });
});
