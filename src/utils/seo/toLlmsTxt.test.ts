import { describe, expect, it } from "vitest";

import { toLlmsTxt } from "./toLlmsTxt";

describe("toLlmsTxt()", () => {
  describe("given the name, summary and sections of a site", () => {
    it("writes the H1, the blockquote and an H2 of link lines per section", () => {
      expect(
        toLlmsTxt({
          title: "myPolitics",
          summary: "Quizy polityczne.",
          sections: [
            {
              title: "Quizy",
              links: [
                {
                  name: "Test poglądów",
                  url: "https://mypolitics.pl/quizzes/mypolitics",
                  description: "Opis quizu.",
                },
              ],
            },
            {
              title: "Optional",
              links: [{ name: "Kontakt", url: "mailto:biuro@mypolitics.pl" }],
            },
          ],
        }),
      ).toBe(
        [
          "# myPolitics",
          "",
          "> Quizy polityczne.",
          "",
          "## Quizy",
          "",
          "- [Test poglądów](https://mypolitics.pl/quizzes/mypolitics): Opis quizu.",
          "",
          "## Optional",
          "",
          "- [Kontakt](mailto:biuro@mypolitics.pl)",
          "",
        ].join("\n"),
      );
    });
  });
});
