import type { LandingQuizSpec } from "@/types/editor-landing";
import type { QuizDraft } from "@/types/quiz-draft";
import { readAiDocument } from "@/utils/quiz-draft/ai/readAiDocument";

// Ids in the shape of the draft's, numbered in order, so that the same quiz
// gets the same ids on the server and in the browser.
const createIds = (seed: number) => {
  let next = 0;

  return () => {
    next += 1;

    return `00000000-0000-4000-9${seed.toString(16).padStart(3, "0")}-${next
      .toString(16)
      .padStart(12, "0")}`;
  };
};

const SCALE = [
  ["Zdecydowanie się zgadzam", "agree_strongly", 2, "agree"],
  ["Zgadzam się", "agree", 1, "agree"],
  ["Nie zgadzam się", "disagree", 1, "disagree"],
  ["Zdecydowanie się nie zgadzam", "disagree_strongly", 2, "disagree"],
] as const;

// An example quiz of a landing page as the quiz draft the editor holds. It
// is written the way an AI assistant writes a quiz and read by the same
// reader as a pasted reply, so the pages show what the editor makes of
// such a reply. The result shows the identities in the header and as a
// ranking (or the ideas, when there is no identity) and every axis.
export const toLandingDraft = (spec: LandingQuizSpec, seed = 0): QuizDraft => {
  const identities = spec.orientations.filter(
    ({ kind }) => kind === "identity",
  );
  const ranked =
    identities.length > 0
      ? identities
      : spec.orientations.filter(({ kind }) => kind === "idea");
  const document = {
    schemaVersion: 1,
    copies: [{ key: "title", value: spec.title }],
    orientations: spec.orientations.map((orientation) => ({
      id: orientation.id,
      kind: orientation.kind,
      copies: [{ key: "name", value: orientation.name }],
      config: [{ key: "color", value: orientation.color }],
    })),
    categories: [],
    questions: (spec.questions ?? []).map((question) => ({
      kind: "single",
      copies: [{ key: "text", value: question.text }],
      answers: SCALE.map(([text, step, weight, side]) => ({
        copies: [{ key: "text", value: text }],
        config: [
          { key: "step", value: step },
          { key: "weight", value: weight },
        ],
        effects: question[side].map((orientationId) => ({ orientationId })),
      })),
    })),
    axes: (spec.axes ?? []).map((axis) => ({
      id: axis.id,
      kind: "regular",
      sides: { start: [axis.start], end: [axis.end] },
      copies: [{ key: "name", value: axis.name }],
    })),
    resultModules: [
      ...(identities.length > 0
        ? [{ type: "header", orientationIds: identities.map(({ id }) => id) }]
        : []),
      ...(ranked.length > 0
        ? [
            {
              type: "horizontal_bar",
              column: "start",
              orientationIds: ranked.map(({ id }) => id),
            },
          ]
        : []),
      ...(spec.axes ?? []).map((axis) => ({
        type: "double_axis",
        column: "end",
        axisIds: [axis.id],
      })),
    ],
  };
  const read = readAiDocument(document, createIds(seed));

  if (!read.ok) {
    throw new Error(
      `The example quiz "${spec.slug}" cannot be read: ${JSON.stringify(read.problems)}`,
    );
  }

  return read.draft;
};

// The draft once its author has picked a symbol for each orientation in
// the editor: an assistant's reply sets no avatars.
export const withLandingAvatars = (
  draft: QuizDraft,
  spec: LandingQuizSpec,
): QuizDraft => ({
  ...draft,
  orientations: draft.orientations.map((orientation, index) => ({
    ...orientation,
    config: [
      ...orientation.config,
      { key: "avatar.style", value: "05" },
      { key: "avatar.symbol", value: spec.orientations[index].symbol },
    ],
  })),
});
