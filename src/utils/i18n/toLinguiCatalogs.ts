import type { CatalogueUnit, LinguiCatalogConfig } from "../../types/i18n";

const CATALOGUE_DIR = "<rootDir>/src/locales/{locale}";

// The name of the catalogue of everything outside the units.
const APP_CATALOGUE = "app";

// Lingui matches `include` and `exclude` as globs: a route file such as
// `gdpr[.]pdf.tsx` has to have its brackets escaped to match itself. Lingui
// escapes the names of its catalogues the same way; braces are added. A
// backslash cannot escape, it is a path separator on Windows.
const escapeGlob = (path: string): string => path.replace(/[[\]{}()]/g, "[$&]");

// The `catalogs` of `lingui.config.js`: one per unit, then the catalogue of
// the rest of `src`, which leaves out the units and the catalogues themselves.
// A folder is given to Lingui as it is (Lingui adds the glob of its files and
// tells a folder by its path), a file as a glob.
export const toLinguiCatalogs = (
  units: readonly CatalogueUnit[],
): LinguiCatalogConfig[] => [
  ...units.map(({ name, sources }) => ({
    path: `${CATALOGUE_DIR}/${name}`,
    include: sources.map(({ path, isDirectory }) =>
      isDirectory ? `${path}/` : escapeGlob(path),
    ),
  })),
  {
    path: `${CATALOGUE_DIR}/${APP_CATALOGUE}`,
    include: ["src"],
    exclude: [
      "src/locales/**",
      ...units.flatMap(({ sources }) =>
        sources.map(({ path, isDirectory }) =>
          isDirectory ? `${escapeGlob(path)}/**` : escapeGlob(path),
        ),
      ),
    ],
  },
];
