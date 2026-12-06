import { readFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";

// Relative imports: React Router loads this file for its config, where the
// `@` alias is not resolved.
import type { PageScriptSize } from "../../types/budget";
import { getInitialScriptPaths } from "./getInitialScriptPaths";

// How much JavaScript a built page loads before it can run: the files its
// HTML names, compressed with gzip as a server sends them, summed.
export const measureInitialScripts = async (
  directory: string,
  htmlFile: string,
): Promise<PageScriptSize> => {
  const html = await readFile(path.join(directory, htmlFile), "utf8");
  const files = getInitialScriptPaths(html);
  const sizes = await Promise.all(
    files.map(
      async (file) =>
        gzipSync(await readFile(path.join(directory, file))).byteLength,
    ),
  );

  return {
    htmlFile,
    files: files.length,
    gzipBytes: sizes.reduce((total, size) => total + size, 0),
  };
};
