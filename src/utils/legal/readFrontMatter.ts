// The front matter of a legal document and the Markdown after it.
export interface FrontMatter {
  // A key given once holds its text; a key given more than once (the entries
  // of `history`) holds the list of its texts, in order.
  data: Record<string, string | string[]>;
  body: string;
}

const FENCE = "---";

const unquote = (value: string): string =>
  /^(["']).*\1$/.test(value) ? value.slice(1, -1) : value;

const addValue = (
  data: FrontMatter["data"],
  key: string,
  value: string,
): void => {
  const current = data[key];

  if (current === undefined) data[key] = value;
  else data[key] = [...(Array.isArray(current) ? current : [current]), value];
};

// Reads the block between the opening and the closing `---` lines at the top
// of a file. It holds one `key: value` per line; a value may be quoted, and a
// line that starts with `#` is a comment. Nothing nested: the documents need
// flat fields only, and `marked`, the one parser approved for them, reads no
// front matter. A file without the block, or a line that is not
// `key: value`, is an error, so that a broken document fails the build.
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

    addValue(data, match[1], unquote(match[2].trim()));
  }

  return { data, body: lines.slice(end + 1).join("\n") };
};
