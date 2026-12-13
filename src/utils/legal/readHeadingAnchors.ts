// An anchor is words of lower-case English letters and digits joined by
// hyphens.
const ANCHOR = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const HEADING_WITH_ANCHOR = /^(#{2,6}[ \t]+.*?)[ \t]+\{#([^}\s]*)\}[ \t]*$/;
const HEADING = /^#{2,6}[ 	]/;

// Takes the explicit anchor off the end of every heading of the Markdown
// body (`## Prawa użytkownika {#user-rights}`) and returns the body without
// them, with the anchors in the order of the headings. A heading without an
// anchor, an anchor that is not English words joined by hyphens, and an
// anchor used twice are errors: an anchor is part of an address, so it is
// written, not made from the Polish text of the heading.
export const readHeadingAnchors = (
  body: string,
): { body: string; anchors: string[] } => {
  const anchors: string[] = [];
  const lines = body.split("\n").map((line) => {
    if (!HEADING.test(line)) return line;

    const match = HEADING_WITH_ANCHOR.exec(line);

    if (!match) {
      throw new Error(
        `The heading "${line.trim()}" has no anchor; end it with {#english-anchor}`,
      );
    }

    const anchor = match[2];

    if (!ANCHOR.test(anchor)) {
      throw new Error(
        `The anchor #${anchor} is not English words joined by hyphens`,
      );
    }

    if (anchors.includes(anchor)) {
      throw new Error(`The anchor #${anchor} is used by two headings`);
    }

    anchors.push(anchor);

    return match[1];
  });

  return { body: lines.join("\n"), anchors };
};
