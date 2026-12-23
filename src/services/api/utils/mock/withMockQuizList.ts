import { type AxiosAdapter, HttpStatusCode } from "axios";

import type { MockQuizListItem } from "@/types/quiz-mock-list";
import { safely } from "@/utils/function/safely";

import { toMockReply } from "./toMockReply";

const LIST_PATH = "/v1/survey";

// What a quiz is known by, whichever list it is in: its project and its
// slugs.
const getKeys = (item: Partial<MockQuizListItem>): string[] => [
  ...(item.project ? [item.project.id] : []),
  ...(item.slugs ?? []),
];

// An adapter that adds the quizzes that are not in the API yet to its list
// of quizzes by tags, as they will be there once they are uploaded and
// tagged. A quiz the API's list already has is the API's alone, so an
// uploaded quiz replaces its prepared copy by itself. No prepared quiz is the
// hero when the API's list has one, as the hero shows one quiz. When the API
// does not answer, or is not to be asked (`isOffline`), the list is the
// prepared quizzes alone. Every other request goes to `adapter` as it is.
export const withMockQuizList = (
  adapter: AxiosAdapter,
  prepared: readonly MockQuizListItem[],
  { isOffline }: { isOffline: boolean },
): AxiosAdapter => {
  const readList = async (
    config: Parameters<AxiosAdapter>[0],
  ): Promise<Partial<MockQuizListItem>[]> => {
    try {
      const { data } = await adapter(config);
      const list: unknown =
        typeof data === "string"
          ? safely(() => JSON.parse(data), undefined)
          : data;

      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  };

  return async (config) => {
    const tags: unknown = config.params?.tags;

    if (
      (config.method ?? "get").toLowerCase() !== "get" ||
      config.url !== LIST_PATH ||
      typeof tags !== "string"
    ) {
      return adapter(config);
    }

    const wanted = tags.split(",");
    const listed = isOffline ? [] : await readList(config);
    const known = new Set(listed.flatMap(getKeys));
    const hasHero = listed.some((item) => item.tags?.includes("hero"));
    const added = prepared
      .map((item) => ({
        ...item,
        tags: item.tags.filter((tag) => !(hasHero && tag === "hero")),
      }))
      .filter(
        (item) =>
          item.tags.some((tag) => wanted.includes(tag)) &&
          !getKeys(item).some((key) => known.has(key)),
      );

    return toMockReply(config, HttpStatusCode.Ok, [...listed, ...added]);
  };
};
