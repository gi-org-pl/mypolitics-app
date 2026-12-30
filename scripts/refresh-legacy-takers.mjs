import { readFile, writeFile } from "node:fs/promises";

// Reads from the old site how many times each migrated quiz was filled in
// there and compares it with src/constants/legacy-quiz-takers.ts. It only
// opens the public pages of the quizzes, which starts no quiz:
//
//   node scripts/refresh-legacy-takers.mjs            shows the difference
//   node scripts/refresh-legacy-takers.mjs --write    and rewrites the file
//
// Run it right before mypolitics.pl moves to this app: afterwards there is
// no old site to read. It ends with 1, and writes nothing, when a counter
// cannot be read. LEGACY_SITE_URL names another address of the old site.
const SITE_URL = process.env.LEGACY_SITE_URL || "https://mypolitics.pl";
const TIMEOUT_MS = 30_000;

// The old site keeps a page for an hour, and rebuilds an older one only once
// it was asked for. The second reading is thus at most an hour behind.
const READINGS = 2;

const FILE = new URL("../src/constants/legacy-quiz-takers.ts", import.meta.url);

// The slug of each quiz here, and its slug on the old site.
const LEGACY_SLUGS = {
  "wyborczy-2023": "wyborczy2023",
  "test-na-orientacje-seksualna": "EYAL5MGNw8",
  "eurowyborczy-2024": "eurowyborczy2024",
  "test-filozoficzny": "yH_h8rnNix",
  "600-pytan": "7-vTS639ty",
  "preferencje-muzyczne": "Ff_Cuw4vQH",
  "test-polityczny-lat-90": "1MRfrZ26Fl",
  "test-meskosci": "-MiJtqsNoK",
  "2137values": "aeCQPZ9b0h",
  "warszawski-radar-wyborczy": "warszawski2024",
  "kraje-starozytne": "-TJxxhTS47",
  "polityka-usa-2022": "R-PpQNiKrE",
};

/** The counter of the quiz with that slug, anywhere in the data of a page. */
const findCounter = (value, legacySlug) => {
  if (typeof value !== "object" || value === null) return undefined;

  const counter = value.meta?.statistics?.surveysNumber;

  if (value.slug === legacySlug && Number.isInteger(counter)) return counter;

  for (const child of Object.values(value)) {
    const found = findCounter(child, legacySlug);

    if (found !== undefined) return found;
  }

  return undefined;
};

const readCounter = async (legacySlug) => {
  const url = `${SITE_URL}/quizzes/${legacySlug}`;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) throw new Error(`${url} answered ${response.status}`);

  const data = /<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s.exec(
    await response.text(),
  )?.[1];
  const counter = data && findCounter(JSON.parse(data), legacySlug);

  if (!counter) throw new Error(`${url} has no counter`);

  return counter;
};

/** The number as the linter wants it: grouped from five digits on. */
const toLiteral = (number) =>
  number < 10_000
    ? String(number)
    : String(number).replace(/\B(?=(\d{3})+$)/g, "_");

const refresh = async () => {
  const source = await readFile(FILE, "utf8");
  const today = new Date().toISOString().slice(0, 10);
  let refreshed = source.replace(
    /read on \d{4}-\d{2}-\d{2}/,
    `read on ${today}`,
  );
  const counters = {};

  for (let reading = 0; reading < READINGS; reading++) {
    for (const [slug, legacySlug] of Object.entries(LEGACY_SLUGS)) {
      const counter = await readCounter(legacySlug);

      counters[slug] = Math.max(counters[slug] ?? 0, counter);
    }
  }

  for (const [slug, counter] of Object.entries(counters)) {
    const entry = new RegExp(`("${slug}": )([\\d_]+)`);
    const kept = entry.exec(source)?.[2];

    if (kept === undefined) throw new Error(`${slug} is not in the file`);

    // The counters only grow: a lower one is an older copy of the page.
    const takers = Math.max(Number(kept.replaceAll("_", "")), counter);

    refreshed = refreshed.replace(entry, `$1${toLiteral(takers)}`);
    console.log(`${slug}: ${kept} -> ${toLiteral(takers)}`);
  }

  if (process.argv.includes("--write")) await writeFile(FILE, refreshed);
};

try {
  await refresh();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
