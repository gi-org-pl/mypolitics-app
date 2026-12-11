import type { CatalogueSource, CatalogueUnit } from "../../types/i18n";

// Folders whose children are each a unit of their own. A child of
// `src/components` itself is a domain, and the children of the domain are the
// units.
const GROUP_DEPTH: Record<string, number> = {
  components: 2,
  constants: 1,
  pages: 1,
  utils: 1,
};

const toSafeName = (name: string): string =>
  name.replace(/[^A-Za-z0-9._-]/g, "_");

// A file unit is named after its file, so `admin.tsx` and `admin.test.tsx`
// share one catalogue.
const toFileUnitName = (fileName: string): string =>
  toSafeName(
    fileName.replace(/\.[^.]+$/, "").replace(/\.(test|spec|stories)$/, ""),
  );

const toUnitOf = (
  file: string,
): { name: string; source: CatalogueSource } | undefined => {
  const segments = file.split("/");
  const depth = GROUP_DEPTH[segments[1]];

  if (segments[0] !== "src" || depth === undefined) {
    return undefined;
  }

  const childIndex = depth + 1;

  if (segments.length <= childIndex) {
    return undefined;
  }

  const child = segments[childIndex];
  const isDirectory = segments.length > childIndex + 1;
  const group = segments.slice(1, childIndex).map(toSafeName).join("/");

  return {
    name: `${group}/${isDirectory ? toSafeName(child) : toFileUnitName(child)}`,
    source: {
      path: segments.slice(0, childIndex + 1).join("/"),
      isDirectory,
    },
  };
};

// The catalogue units of the source files (paths relative to the root of the
// repository, with `/`): a component folder of a domain, a folder of
// `src/utils`, a file of `src/constants` or `src/pages` - each only when one
// of its files has texts (`hasTexts`, asked no more than needed: once a folder
// is known to have texts, its other files are not read). A file outside them
// belongs to no unit, its texts go into the catalogue of the rest of the app.
// Sorted by name, so the configuration is the same on every machine.
export const getCatalogueUnits = (
  files: readonly string[],
  hasTexts: (file: string) => boolean,
): CatalogueUnit[] => {
  const units = new Map<string, Map<string, CatalogueSource>>();

  for (const file of files) {
    const unit = toUnitOf(file);

    if (
      unit &&
      !units.get(unit.name)?.has(unit.source.path) &&
      hasTexts(file)
    ) {
      const sources =
        units.get(unit.name) ?? new Map<string, CatalogueSource>();

      sources.set(unit.source.path, unit.source);
      units.set(unit.name, sources);
    }
  }

  return [...units]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([name, sources]) => ({
      name,
      sources: [...sources.values()].sort((a, b) =>
        a.path < b.path ? -1 : a.path > b.path ? 1 : 0,
      ),
    }));
};
