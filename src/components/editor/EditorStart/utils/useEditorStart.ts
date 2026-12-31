import { useEffect, useMemo, useState } from "react";

import type { QuizDraft } from "@/types/quiz-draft";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { readAiReply } from "@/utils/quiz-draft/ai/readAiReply";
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
  const [reply, setReply] = useState({ text: "", name: "" });
  const [state, setState] = useState<"idle" | "creating" | "failed">("idle");
  const sources = useStartSources(store);
  const source = sources.find(({ key }) => key === sourceKey);
  const sourceDraft = useSourceDraft(source, store, readProject);
  const copied = sourceDraft.status === "ready" ? sourceDraft.draft : undefined;
  const copy = useCopyChoice(copied);
  // The file's text is parsed, and the preview built, only when what they
  // come from changes - not on every keystroke in another field.
  const fileRead = useMemo(
    () => (file.text.trim() ? readDraftText(file.text) : undefined),
    [file.text],
  );
  const replyRead = useMemo(
    () => (reply.text.trim() ? readAiReply(reply.text) : undefined),
    [reply.text],
  );
  const { choice } = copy;
  const { input, preview } = useMemo((): {
    input?: StartDraftInput;
    preview?: QuizDraft;
  } => {
    if (mode === "blank") {
      return {
        input: { mode, title },
        preview: createBlankDraft(PREVIEW_ID, title),
      };
    }

    if (mode === "copy" && copied && choice.parts.size > 0) {
      return {
        input: { mode, title, source: copied, choice },
        preview: copyDraftParts(copied, {
          id: PREVIEW_ID,
          title,
          parts: choice.parts,
          questionIds: choice.questionIds,
        }),
      };
    }

    // The quiz the assistant wrote is stored as a draft file is: the reader
    // has made it a draft, so the store only has to give it its id.
    if (mode === "ai" && replyRead?.ok) {
      return {
        input: {
          mode: "file",
          text: JSON.stringify(replyRead.draft),
          fileName: reply.name,
        },
        preview: replyRead.draft,
      };
    }

    if (mode === "file" && fileRead?.ok) {
      return {
        input: { mode, text: file.text, fileName: file.name },
        preview: fileRead.draft,
      };
    }

    return {};
  }, [mode, title, copied, choice, fileRead, file, replyRead, reply.name]);
  const counts: DraftPartCounts | undefined =
    preview && countDraftParts(preview);

  // A failure is about the draft that was tried, not the one described now.
  useEffect(() => {
    setState((current) => (current === "failed" ? "idle" : current));
  }, [input]);

  const chooseMode: typeof setMode = (next) => {
    setMode(next);
    if (typeof next === "string")
      sendPosthogEvent("editor_way_chosen", { way: next });
  };

  const create = async () => {
    if (!input || state === "creating") return;

    setState("creating");
    const created = await createStartDraft(input, store).catch(() => ({
      ok: false as const,
    }));

    if (created.ok) {
      sendPosthogEvent("editor_draft_created", { way: mode });
      onCreated(created.id);
    } else {
      setState("failed");
      sendPosthogEvent("editor_failed", { action: "create", reason: "failed" });
    }
  };

  return {
    mode,
    setMode: chooseMode,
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
    reply,
    setReply,
    replyRead,
    counts,
    canCreate: input !== undefined && state !== "creating",
    isCreating: state === "creating",
    isFailed: state === "failed",
    create,
  };
};
