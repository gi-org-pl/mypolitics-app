import { COPY_CONTENT_KEYS } from "@/constants/draft-store";
import { isRecord } from "@/utils/object/isRecord";
import { toStableJson } from "@/utils/object/toStableJson";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";

const hasId = (item: unknown): item is { id: string } =>
  isRecord(item) && typeof item.id === "string";

// Lists of items with ids in the order of their ids, all the way down: the
// API need not answer them in one order, and a change of order the editor
// makes shows in their `position`.
const sortById = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    const items = value.map(sortById);

    return items.every(hasId)
      ? [...items].sort((a, b) => (a.id < b.id ? -1 : Number(a.id > b.id)))
      : items;
  }
  if (!isRecord(value)) return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, each]) => [key, sortById(each)]),
  );
};

// The content of a copy on the account - the survey's content fields and its
// result sections, as the API answers them - as a short text that changes
// whenever the content does.
export const toCopyFingerprint = (
  survey: Readonly<Record<string, unknown>>,
  sections: unknown,
): string => {
  const content = Object.fromEntries(
    COPY_CONTENT_KEYS.map((key) => [key, survey[key] ?? null]),
  );
  const text = toStableJson(sortById({ survey: content, sections }));

  return `${getFnv1aHash(text).toString(36)}-${text.length.toString(36)}`;
};
