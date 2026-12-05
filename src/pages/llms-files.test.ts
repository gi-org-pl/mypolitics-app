// @vitest-environment node
import { describe, expect, it } from "vitest";

import { getLegalMarkdown } from "@/utils/legal/getLegalMarkdown";
import { getLlmsTxt } from "@/utils/seo/getLlmsTxt";

import { loader as gdprLoader } from "./gdpr[.]md";
import { loader as llmsLoader } from "./llms[.]txt";
import { loader as privacyLoader } from "./privacy[.]md";
import { loader as termsLoader } from "./terms[.]md";

describe("the routes of the files for language models", () => {
  describe("given /llms.txt", () => {
    it("answers with the summary of the site as plain text", async () => {
      const response = llmsLoader();

      expect(response.headers.get("Content-Type")).toBe(
        "text/plain; charset=utf-8",
      );
      expect(await response.text()).toBe(getLlmsTxt());
    });
  });

  describe.each([
    ["terms", termsLoader],
    ["privacy", privacyLoader],
    ["gdpr", gdprLoader],
  ] as const)("given /%s.md", (kind, loader) => {
    it("answers with the document as Markdown", async () => {
      const response = loader();

      expect(response.headers.get("Content-Type")).toBe(
        "text/markdown; charset=utf-8",
      );
      expect(await response.text()).toBe(getLegalMarkdown(kind));
    });
  });
});
