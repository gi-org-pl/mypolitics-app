import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduScenariosFileLink } from "./EduScenariosFileLink";

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

describe("<EduScenariosFileLink />", () => {
  describe("given a file", () => {
    it("downloads it, named by what it is and its format", () => {
      renderWithI18n(
        <EduScenariosFileLink
          fileId="worksheet-eu"
          url="https://x/karta.pdf"
          label="Karta pracy"
        />,
      );

      const link = screen.getByRole("link", { name: "Karta pracy PDF" });

      expect(link).toHaveAttribute("href", "https://x/karta.pdf");
      expect(link).toHaveAttribute("download");

      fireEvent.click(link);

      expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith(
        "worksheet-eu",
      );
    });
  });
});
