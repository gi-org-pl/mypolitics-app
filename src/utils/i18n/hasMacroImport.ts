import { readFileSync } from "node:fs";
import path from "node:path";

const MACRO_IMPORT = /["']@lingui\/(?:core\/macro|react\/macro|macro)["']/;

// Whether the file at `file` (relative to `rootDir`) imports a Lingui macro,
// the way the code of this repository puts its texts into the catalogues.
export const hasMacroImport = (rootDir: string, file: string): boolean =>
  MACRO_IMPORT.test(readFileSync(path.join(rootDir, file), "utf8"));
