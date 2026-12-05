import { z } from "zod";

// The utils of the legal documents also run inside the Vite config, which
// does not resolve the `@` alias, so they import each other by relative paths.
import {
  LEGAL_SUMMARY_ICON_NAMES,
  LEGAL_SUMMARY_SIZE,
} from "../../constants/legal";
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

// One `summary` line: "icon | heading | text | anchor of the section".
const summaryLineSchema = z
  .string()
  .transform((line) => {
    const [icon, heading, ...rest] = line.split("|").map((part) => part.trim());

    return {
      icon,
      heading,
      text: rest.slice(0, -1).join(" | "),
      section: rest.at(-1),
    };
  })
  .pipe(
    z.object({
      icon: z.enum(LEGAL_SUMMARY_ICON_NAMES),
      heading: trimmedTextSchema,
      text: trimmedTextSchema,
      section: trimmedTextSchema,
    }),
  );

const toLines = (value?: string | string[]): string[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value];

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
    summary: z
      .union([z.string(), z.array(z.string())])
      .optional()
      .transform(toLines)
      .pipe(
        z
          .array(summaryLineSchema)
          .refine(
            (items) =>
              items.length === 0 ||
              (items.length >= LEGAL_SUMMARY_SIZE.min &&
                items.length <= LEGAL_SUMMARY_SIZE.max),
            `A summary has ${LEGAL_SUMMARY_SIZE.min} to ${LEGAL_SUMMARY_SIZE.max} points`,
          ),
      ),
  })
  .refine(
    ({ version, history }) =>
      history.some((entry) => entry.version === version),
    { message: "The history lists the version in force", path: ["history"] },
  );
