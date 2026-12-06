import { useState } from "react";

import type { QuizDraft } from "@/types/quiz-draft";
import { copyDraftParts } from "@/utils/quiz-draft/copyDraftParts";
import { createBlankDraft } from "@/utils/quiz-draft/createBlankDraft";

import type {
  DraftPartCounts,
  EditorStartProps,
  StartMode,
} from "../EditorStart.types";
import { countDraftParts } from "./countDraftParts";
import { createStartDraft, type StartDraftInput } from "./createStartDraft";
import { readDraftText } from "./readDraftText";
import { useCopyChoice } from "./useCopyChoice";
import { useSourceDraft } from "./useSourceDraft";
import { useStartSources } from "./useStartSources";

// Only the counts of a preview are shown, so its ids need not be new.
const PREVIEW_ID = "00000000-0000-4000-8000-000000000000";

// The start page's state: the chosen way, the title, the source and parts of
// a copy, the text of a file - and the draft they describe, whose counts the
// summary shows and which "Utwórz szkic" stores and opens.
export const useEditorStart = ({
  store,
  onCreated,
  readProject,
}: EditorStartProps) => {
  const [mode, setMode] = useState<StartMode>();
  const [title, setTitle] = useState("");
  const [query, setQuery] = useState("");
  const [sourceKey, setSourceKey] = useState<string>();
  const [file, setFile] = useState({ text: "", name: "" });
  const [state, setState] = useState<"idle" | "creating" | "failed">("idle");
  const sources = useStartSources(store);
  const source = sources.find(({ key }) => key === sourceKey);
  const sourceDraft = useSourceDraft(source, store, readProject);
  const copied = sourceDraft.status === "ready" ? sourceDraft.draft : undefined;
  const copy = useCopyChoice(copied);
  const fileRead = file.text.trim() ? readDraftText(file.text) : undefined;

  const input: StartDraftInput | undefined =
    mode === "blank"
      ? { mode, title }
      : mode === "copy" && copied && copy.choice.parts.size > 0
        ? { mode, title, source: copied, choice: copy.choice }
        : mode === "file" && fileRead?.ok
          ? { mode, text: file.text, fileName: file.name }
          : undefined;
  const preview: QuizDraft | undefined =
    input?.mode === "blank"
      ? createBlankDraft(PREVIEW_ID, title)
      : input?.mode === "copy"
        ? copyDraftParts(input.source, {
            id: PREVIEW_ID,
            title,
            parts: input.choice.parts,
            questionIds: input.choice.questionIds,
          })
        : fileRead?.ok && mode === "file"
          ? fileRead.draft
          : undefined;
  const counts: DraftPartCounts | undefined =
    preview && countDraftParts(preview);

  const create = async () => {
    if (!input || state === "creating") return;

    setState("creating");
    const created = await createStartDraft(input, store).catch(() => ({
      ok: false as const,
    }));

    if (created.ok) {
      onCreated(created.id);
    } else {
      setState("failed");
    }
  };

  return {
    mode,
    setMode,
    title,
    setTitle,
    query,
    setQuery,
    sources,
    sourceKey,
    setSourceKey,
    sourceDraft,
    copy,
    file,
    setFile,
    fileError: fileRead && !fileRead.ok ? fileRead.error : undefined,
    counts,
    canCreate: input !== undefined && state !== "creating",
    isCreating: state === "creating",
    isFailed: state === "failed",
    create,
  };
};
