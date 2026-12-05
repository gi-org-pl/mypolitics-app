import { z } from "zod";

// The utils of the legal documents also run inside the Vite config, which
// does not resolve the `@` alias, so they import each other by relative paths.
import { trimmedTextSchema } from "../zod/trimmedTextSchema";

// A day of the calendar written as YYYY-MM-DD: 2023-02-30 has the form but
// is no day, and the date the browser reads it as would be 2023-03-02.
const isCalendarDay = (date: string): boolean => {
  const time = Date.parse(`${date}T00:00:00Z`);

  return (
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(time) &&
    new Date(time).toISOString().startsWith(date)
  );
};

const isoDateSchema = z
  .string()
  .refine(isCalendarDay, "A date is a day of the calendar, as YYYY-MM-DD");

// One `history` line: "version | date | what changed".
const historyLineSchema = z
  .string()
  .transform((line) => {
    const [version = "", date = "", ...note] = line
      .split("|")
      .map((part) => part.trim());

    return { version, date, note: note.join(" | ") };
  })
  .pipe(
    z.object({
      version: trimmedTextSchema,
      date: isoDateSchema,
      note: trimmedTextSchema,
    }),
  );

// The front matter of a legal document. The version in force has to be in
// its history, so that the list of versions on the page always shows it.
export const legalFrontMatterSchema = z
  .object({
    title: trimmedTextSchema,
    // The description of the page for search results and link previews,
    // which show 50 to 160 characters.
    description: z.string().trim().min(50).max(160),
    version: trimmedTextSchema,
    lastUpdated: isoDateSchema,
    effectiveFrom: isoDateSchema.optional(),
    history: z
      .union([z.string(), z.array(z.string())])
      .transform((value) => (Array.isArray(value) ? value : [value]))
      .pipe(z.array(historyLineSchema).min(1)),
  })
  .refine(
    ({ version, history }) =>
      history.some((entry) => entry.version === version),
    { message: "The history lists the version in force", path: ["history"] },
  );
