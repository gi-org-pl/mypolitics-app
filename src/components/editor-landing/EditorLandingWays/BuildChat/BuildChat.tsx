import { Button } from "@gi-org-pl/athena";
import { Plural, Trans } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { BuildChatProps } from "./BuildChat.types";

// How many of its questions the reply shows before it fades out.
const SHOWN_QUESTIONS = 4;

const BUBBLE_CLASS_NAME = "w-fit px-4 py-3 text-base leading-5.5";

// The author's chat with an AI assistant, over the outlines of the quiz that
// does not exist yet, and the step the editor takes from there: the reply is
// pasted in.
export const BuildChat = ({
  title,
  questions,
  resultCount,
  isShown,
  onPaste,
}: BuildChatProps) => (
  <div
    inert={!isShown}
    className={`pointer-events-none absolute inset-0 z-10 flex items-start justify-center px-4 pt-10 transition-[opacity,scale] duration-300 ease-in motion-reduce:transition-none md:items-center md:pt-0 ${isShown ? "" : "scale-90 opacity-0"}`}
  >
    <div
      className={`flex w-full max-w-125 flex-col gap-3 rounded-3xl bg-white p-4 shadow-[0_16px_48px_-12px_rgb(0_54_66/0.35)] md:p-6 ${isShown ? "pointer-events-auto" : ""}`}
    >
      <p
        className={`${BUBBLE_CLASS_NAME} max-w-[85%] self-end rounded-2xl rounded-br-md bg-gi-primary text-white`}
      >
        <Trans>
          Zrób quiz: <strong>{title}</strong>
        </Trans>
      </p>
      <div
        className={`${BUBBLE_CLASS_NAME} flex flex-col gap-2 md:max-w-[85%] rounded-2xl rounded-bl-md bg-gi-ash text-gi-primary`}
      >
        <p className="font-bold">
          <Plural
            value={questions.length}
            one="# pytanie"
            few="# pytania"
            many="# pytań"
            other="# pytania"
          />
          {", "}
          <Plural
            value={resultCount}
            one="# wynik"
            few="# wyniki"
            many="# wyników"
            other="# wyniku"
          />
        </p>
        <ol className="flex list-inside list-decimal flex-col gap-1.5 mask-b-from-30% text-sm leading-5">
          {questions.slice(0, SHOWN_QUESTIONS).map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ol>
      </div>
      <Button
        type="primary"
        variant="primary"
        onClick={onPaste}
        className={`mt-1 h-13 w-full text-base leading-none font-bold ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Wklej odpowiedź AI</Trans>
      </Button>
    </div>
  </div>
);
