import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { QUIZ_PROJECT_IDS } from "@/constants/quiz";

import { getLlmsTxt } from "./getLlmsTxt";

const text = getLlmsTxt();

const linkLines = (section: string) => {
  const [, body = ""] = text.split(`\n## ${section}\n`);

  return body
    .split("\n## ")[0]
    .split("\n")
    .filter((line) => line.startsWith("- ["));
};

describe("getLlmsTxt()", () => {
  it("starts with the name of the site and a summary as a blockquote", () => {
    expect(text.startsWith("# myPolitics\n\n> myPolitics to bezpłatne")).toBe(
      true,
    );
  });

  it("has a line for every quiz the app has a page for, linking its page", () => {
    expect(linkLines("Quizy")).toHaveLength(
      Object.keys(QUIZ_PROJECT_IDS).length,
    );
    for (const slug of Object.keys(QUIZ_PROJECT_IDS)) {
      expect(text).toContain(`(https://mypolitics.pl/quizzes/${slug}): `);
    }
  });

  it("has a line for every quiz the build read from the API's list, after them", () => {
    const quizzes = getLlmsTxt([
      { slug: "new-quiz", name: "Nowy quiz", description: "Quiz o wodzie." },
    ])
      .split("\n## Jak liczymy wyniki\n")[0]
      .trimEnd();

    expect(
      quizzes.endsWith(
        "\n- [Nowy quiz](https://mypolitics.pl/quizzes/new-quiz): Quiz o wodzie.",
      ),
    ).toBe(true);
  });

  it("links the method of the results", () => {
    expect(linkLines("Jak liczymy wyniki")).toEqual([
      expect.stringContaining("(https://mypolitics.pl/static/whitepaper.pdf)"),
    ]);
  });

  it("links a method document the app serves itself", () => {
    expect(existsSync(`public${new URL(PATHS.whitepaperPDF).pathname}`)).toBe(
      true,
    );
  });

  it("links the legal documents as Markdown", () => {
    expect(
      linkLines("Dokumenty").map((line) => line.match(/\((.+?)\)/)?.[1]),
    ).toEqual([
      "https://mypolitics.pl/terms.md",
      "https://mypolitics.pl/privacy.md",
      "https://mypolitics.pl/gdpr.md",
    ]);
  });

  it("ends with the optional section: the foundation and the contact", () => {
    expect(linkLines("Optional")).toEqual([
      expect.stringContaining(
        "[Fundacja Generacja Innowacja](https://gi.org.pl)",
      ),
      expect.stringContaining("(mailto:biuro@mypolitics.pl)"),
    ]);
  });

  it("never links a result", () => {
    expect(text).not.toContain("/results");
  });

  it("follows the format: an H1, a blockquote, H2 sections of link lines", () => {
    for (const line of text.split("\n")) {
      expect(line === "" || /^(# |> |## |- \[.+\]\(.+\))/.test(line)).toBe(
        true,
      );
    }
  });
});
