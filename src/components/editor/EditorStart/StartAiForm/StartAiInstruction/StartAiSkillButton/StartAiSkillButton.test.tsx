import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { downloadTextFile } from "@/utils/file/downloadTextFile";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiSkillButton } from "./StartAiSkillButton";

vi.mock("@/utils/file/downloadTextFile", () => ({
  downloadTextFile: vi.fn(),
}));

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

describe("<StartAiSkillButton />", () => {
  afterEach(() => {
    vi.mocked(downloadTextFile).mockClear();
  });

  describe("when pressed", () => {
    it("hands the browser SKILL.md: the front matter, then the instruction", () => {
      renderWithI18n(<StartAiSkillButton instruction="# Polecenie" />);

      fireEvent.click(
        screen.getByRole("button", { name: "Pobierz jako skill" }),
      );

      expect(downloadTextFile).toHaveBeenCalledTimes(1);

      const [fileName, content, type] =
        vi.mocked(downloadTextFile).mock.calls[0];

      expect(fileName).toBe("SKILL.md");
      expect(content).toMatch(/^---\nname: mypolitics-quiz\n/);
      expect(content.endsWith("---\n\n# Polecenie")).toBe(true);
      expect(type).toBe("text/markdown");
      expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith("ai-skill");
    });
  });
});
