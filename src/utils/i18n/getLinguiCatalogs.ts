// Relative imports: Lingui loads this file for its config, where the `@`
// alias is not resolved.
import type { LinguiCatalogConfig } from "../../types/i18n";
import { getCatalogueUnits } from "./getCatalogueUnits";
import { hasMacroImport } from "./hasMacroImport";
import { listSourceFiles } from "./listSourceFiles";
import { toLinguiCatalogs } from "./toLinguiCatalogs";

// The catalogues of the repository at `rootDir`, for `lingui.config.js`: a
// catalogue file per unit of the code that has texts (`getCatalogueUnits`),
// so pull requests that add texts to different parts of the app change
// different files.
export const getLinguiCatalogs = (rootDir: string): LinguiCatalogConfig[] =>
  toLinguiCatalogs(
    getCatalogueUnits(listSourceFiles(rootDir), (file) =>
      hasMacroImport(rootDir, file),
    ),
  );
