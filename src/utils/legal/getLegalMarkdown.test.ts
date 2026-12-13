import { describe, expect, it } from "vitest";

import { getLegalDocument } from "./getLegalDocument";
import { getLegalMarkdown } from "./getLegalMarkdown";

describe("getLegalMarkdown()", () => {
  describe.each(["terms", "privacy", "gdpr"] as const)(
    "given the %s document",
    (kind) => {
      const markdown = getLegalMarkdown(kind);

      it("starts with its title as the heading", () => {
        expect(
          markdown.startsWith(`# ${getLegalDocument(kind).title}\n\n`),
        ).toBe(true);
      });

      it("has the text of the document without its front matter", () => {
        expect(markdown).toContain("\n## ");
        expect(markdown).not.toMatch(/^---$/m);
        expect(markdown).not.toContain("description:");
        expect(markdown).not.toContain("{#");
      });
    },
  );
});
