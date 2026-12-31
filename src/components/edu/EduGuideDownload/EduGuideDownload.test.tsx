import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduGuideDownload } from "./EduGuideDownload";

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

describe("<EduGuideDownload />", () => {
  describe("given the guide's file with its size", () => {
    it("downloads it and says its format and size", () => {
      renderWithI18n(
        <EduGuideDownload
          file={{
            id: "guide",
            name: createMessage("Poradnik"),
            format: "PDF",
            sizeBytes: 4.2 * 1024 * 1024,
            url: "https://x/poradnik.pdf",
          }}
        />,
      );

      const link = screen.getByRole("link", { name: /Pobierz poradnik/ });

      expect(link).toHaveAttribute("href", "https://x/poradnik.pdf");
      expect(link).toHaveAttribute("download");
      expect(link).toHaveTextContent("PDF, 4,2 MB");

      fireEvent.click(link);

      expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith("guide");
    });
  });

  describe("given a file without its size", () => {
    it("says only its format", () => {
      renderWithI18n(
        <EduGuideDownload
          file={{
            id: "guide",
            name: createMessage("Poradnik"),
            format: "PDF",
            url: "https://x/poradnik.pdf",
          }}
        />,
      );

      expect(screen.getByRole("link")).toHaveTextContent(/PDF$/);
    });
  });
});
