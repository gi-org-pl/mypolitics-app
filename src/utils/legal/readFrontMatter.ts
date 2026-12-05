import type { FrontMatter } from "../../types/legal";
import { unquote } from "../text/unquote";

const FENCE = "---";

// Reads the block between the opening and the closing `---` lines at the top
// of a file. It holds one `key: value` per line; a value may be quoted, and a
// line that starts with `#` is a comment. A key given more than once (the
// lines of `history`) collects its values into a list, in order. Nothing
// nested: the documents need flat fields only, and `marked`, the one parser
// approved for them, reads no front matter. A file without the block, or a
// line that is not `key: value`, is an error, so that a broken document
// fails the build.
export const readFrontMatter = (source: string): FrontMatter => {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");

  if (lines[0]?.trim() !== FENCE) {
    throw new Error("A legal document starts with a front matter block");
  }

  const end = lines.indexOf(FENCE, 1);

  if (end === -1) {
    throw new Error("The front matter block of a legal document is not closed");
  }

  const data: FrontMatter["data"] = {};

  for (const line of lines.slice(1, end)) {
    const text = line.trim();

    if (text === "" || text.startsWith("#")) continue;

    const match = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(text);

    if (!match) {
      throw new Error(`Not a "key: value" line in front matter: ${text}`);
    }

    const [, key, rawValue] = match;
    const value = unquote(rawValue.trim());
    const current = data[key];

    data[key] = current === undefined ? value : [current, value].flat();
  }

  return { data, body: lines.slice(end + 1).join("\n") };
};
