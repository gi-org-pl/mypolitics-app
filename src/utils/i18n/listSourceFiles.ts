import { readdirSync } from "node:fs";
import path from "node:path";

const SOURCE_FILE = /\.[cm]?[jt]sx?$/;

// The source files below `<rootDir>/src`, relative to `rootDir`, with `/`,
// sorted. The compiled catalogues in `src/locales` are left out.
export const listSourceFiles = (rootDir: string): string[] =>
  readdirSync(path.join(rootDir, "src"), {
    recursive: true,
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile() && SOURCE_FILE.test(entry.name))
    .map((entry) =>
      path
        .relative(rootDir, path.join(entry.parentPath, entry.name))
        .split(path.sep)
        .join("/"),
    )
    .filter((file) => !file.startsWith("src/locales/"))
    .sort();
