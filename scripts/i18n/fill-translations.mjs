// Runs after `lingui extract` (`yarn i18n:extract`) and in `yarn i18n:check`.
//
// The catalogues are split per unit of the code (lingui.config.js). Lingui
// never carries a translation from one catalogue file to another, so a
// component moved to another folder, a conflict of a catalogue resolved by
// taking one side, and the move from the single `messages.po` all leave
// English entries empty. This fills them from a translation memory, most
// preferred first:
//   1. the catalogues of the units, as extract left them,
//   2. during a merge, the catalogues of HEAD (the branch), then of
//      MERGE_HEAD (what is merged in), including the old `messages.po`,
//   3. the files given with `--from <file>`,
//   4. catalogue files that belong to no unit any more (a removed or renamed
//      folder, the old `messages.po`), then the obsolete entries of all of them.
// A translation that is there is never changed; during a merge, one that
// differs from the branch is printed for a person to check. Then the files
// that belong to no unit are deleted, in every locale.
//
// `--check` changes nothing and fails when a catalogue file belongs to no
// unit, a message of the code has no English, or one message has different
// English in two catalogues.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { getCatalogs } from "@lingui/cli/api";
import { getConfig } from "@lingui/conf";

import { createTranslationMemory } from "../../src/utils/i18n/createTranslationMemory.ts";
import { fillTranslations } from "../../src/utils/i18n/fillTranslations.ts";
import { findDivergentTranslations } from "../../src/utils/i18n/findDivergentTranslations.ts";
import { findEmptyTranslations } from "../../src/utils/i18n/findEmptyTranslations.ts";
import { findTranslationConflicts } from "../../src/utils/i18n/findTranslationConflicts.ts";
import { toMemoryEntries } from "../../src/utils/i18n/toMemoryEntries.ts";

const LOCALE = "en";
const LOCALES_DIR = "src/locales";

const args = process.argv.slice(2);
const isCheck = args.includes("--check");
const fromFiles = args.flatMap((arg, index) =>
  arg === "--from" && args[index + 1] ? [args[index + 1]] : [],
);

const config = getConfig({ cwd: process.cwd() });
const rootDir = config.rootDir;
const toRelative = (file) =>
  path.relative(rootDir, file).split(path.sep).join("/");

const parse = (content, filename) =>
  config.format.parse(content, {
    locale: LOCALE,
    sourceLocale: config.sourceLocale,
    filename,
  });

const catalogs = await getCatalogs(config);
const declared = new Map(
  catalogs.map((catalog) => [toRelative(catalog.getFilename(LOCALE)), catalog]),
);
const declaredInAnyLocale = new Set(
  catalogs.flatMap((catalog) =>
    config.locales.map((locale) => toRelative(catalog.getFilename(locale))),
  ),
);

const listPoFiles = (locale) => {
  const dir = path.join(rootDir, LOCALES_DIR, locale);

  try {
    return readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".po"))
      .map((entry) => toRelative(path.join(entry.parentPath, entry.name)))
      .sort();
  } catch {
    return [];
  }
};

const orphans = config.locales
  .flatMap(listPoFiles)
  .filter((file) => !declaredInAnyLocale.has(file));
const englishOrphans = orphans.filter((file) =>
  file.startsWith(`${LOCALES_DIR}/${LOCALE}/`),
);

// The catalogues of the units, as they are on disk.
const units = [];

for (const [file, catalog] of declared) {
  units.push({ file, catalog, messages: (await catalog.read(LOCALE)) ?? {} });
}

// The English catalogues of a commit, read in one `git cat-file` call.
const readCommitCatalogues = (ref) => {
  const files = execFileSync(
    "git",
    ["ls-tree", "-r", "--name-only", ref, "--", `${LOCALES_DIR}/${LOCALE}`],
    { cwd: rootDir, encoding: "utf8" },
  )
    .split("\n")
    .filter((file) => file.endsWith(".po"));

  if (files.length === 0) {
    return [];
  }

  const output = execFileSync("git", ["cat-file", "--batch"], {
    cwd: rootDir,
    input: files.map((file) => `${ref}:${file}`).join("\n"),
    maxBuffer: 64 * 1024 * 1024,
  });
  const catalogues = [];
  let offset = 0;

  for (const file of files) {
    const headerEnd = output.indexOf(10, offset);
    const size = Number(
      output.subarray(offset, headerEnd).toString("utf8").split(" ")[2],
    );
    const content = output
      .subarray(headerEnd + 1, headerEnd + 1 + size)
      .toString("utf8");

    catalogues.push({
      origin: `${ref}:${file}`,
      messages: parse(content, file),
    });
    offset = headerEnd + 1 + size + 1;
  }

  return catalogues;
};

const isMerging = (() => {
  try {
    execFileSync("git", ["rev-parse", "-q", "--verify", "MERGE_HEAD"], {
      cwd: rootDir,
      stdio: "ignore",
    });
    return true;
  } catch {
    return false;
  }
})();

const readFileCatalogue = (file) => ({
  origin: toRelative(path.resolve(rootDir, file)),
  messages: parse(readFileSync(path.resolve(rootDir, file), "utf8"), file),
});

const sources = [
  ...units.map(({ file, messages }) => ({ origin: file, messages })),
  ...(isMerging
    ? [...readCommitCatalogues("HEAD"), ...readCommitCatalogues("MERGE_HEAD")]
    : []),
  ...fromFiles.map(readFileCatalogue),
  ...englishOrphans.map(readFileCatalogue),
];

const memory = createTranslationMemory([
  ...sources.flatMap(({ messages, origin }) =>
    toMemoryEntries(messages, origin, "current"),
  ),
  ...sources.flatMap(({ messages, origin }) =>
    toMemoryEntries(messages, origin, "obsolete"),
  ),
]);

if (isCheck) {
  const problems = [
    ...englishOrphans.map(
      (file) =>
        `${file}: belongs to no unit of the code - run yarn i18n:extract`,
    ),
    ...units.flatMap(({ file, messages }) =>
      findEmptyTranslations(messages).map(
        (id) =>
          `${file}: no English for ${id} (msgid "${messages[id].message ?? id}")`,
      ),
    ),
    ...findTranslationConflicts(
      units.map(({ file, messages }) => ({ name: file, messages })),
    ).map(
      ({ id, translations }) =>
        `different English of ${id}: ${translations
          .map(
            ({ catalogue, translation }) => `"${translation}" in ${catalogue}`,
          )
          .join(", ")}`,
    ),
  ];

  for (const problem of problems) {
    console.error(problem);
  }

  console.log(
    problems.length === 0
      ? `i18n check: ${units.length} catalogues, every message has one English translation.`
      : `i18n check: ${problems.length} problem(s).`,
  );
  process.exit(problems.length === 0 ? 0 : 1);
}

let unfilledCount = 0;

for (const unit of units) {
  const { messages, filled, unfilled, ambiguous } = fillTranslations(
    unit.messages,
    memory,
  );

  for (const { id, translation, origin } of filled) {
    console.log(
      `${unit.file}: filled ${id} with "${translation}" from ${origin}`,
    );
  }

  for (const id of ambiguous) {
    console.warn(
      `${unit.file}: ${id} has more than one English translation, check it: ${memory
        .get(id)
        .map(({ translation, origin }) => `"${translation}" (${origin})`)
        .join(", ")}`,
    );
  }

  for (const id of unfilled) {
    console.warn(
      `${unit.file}: no English yet for "${messages[id].message ?? id}"`,
    );
  }

  // During a merge: English the branch has for a message, different from the
  // one the catalogue kept (main changed it, or the branch did).
  if (isMerging) {
    for (const { id, translation, other } of findDivergentTranslations(
      messages,
      memory,
      "HEAD:",
    )) {
      console.warn(
        `${unit.file}: kept "${translation}" for ${id}, your branch has "${other.translation}" (${other.origin}) - check which one is right`,
      );
    }
  }

  unfilledCount += unfilled.length;

  if (filled.length > 0) {
    await unit.catalog.write(LOCALE, messages);
    unit.messages = messages;
  }
}

for (const file of orphans) {
  rmSync(path.resolve(rootDir, file));
  console.log(`${file}: removed, it belongs to no unit of the code`);
}

for (const { id, translations } of findTranslationConflicts(
  units.map(({ file, messages }) => ({ name: file, messages })),
)) {
  console.warn(
    `different English of ${id}, make it one: ${translations
      .map(({ catalogue, translation }) => `"${translation}" in ${catalogue}`)
      .join(", ")}`,
  );
}

if (unfilledCount > 0) {
  console.warn(`${unfilledCount} message(s) still need English.`);
}
