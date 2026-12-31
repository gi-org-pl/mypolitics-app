import { useEffect, useEffectEvent, useRef } from "react";

import type { QuizLastPercent, QuizProgressPercent } from "@/types/analytics";
import type { Survey, SurveySession } from "@/types/survey";
import { getProgress } from "@/utils/survey/questions/getProgress";

interface ProgressListeners {
  onStart?: () => void;
  onProgress?: (percent: QuizProgressPercent) => void;
  onAbandon?: (lastPercent: QuizLastPercent) => void;
}

const PARTS: QuizProgressPercent[] = [25, 50, 75];

// Tells whoever asked to know how far the taker of a quiz got: the first
// question on screen, then every part of the questions answered. Each is told
// once in a session, also when the taker steps back and answers again; a
// session taken up again goes on from where it was left, and a quiz started
// over is another session. A started quiz left before its result - for another
// page of the app, by a reload or by closing the page - is told once too, with
// the last part that was answered, or all of it. Never which question, and never an answer.
export const useProgressReport = (
  survey: Survey,
  session: SurveySession,
  { onStart, onProgress, onAbandon }: ProgressListeners,
): void => {
  const { done, all } = getProgress(survey, session);
  const isStarted = done > 0 || session.phase === "questions";
  const passed = PARTS.filter((part) => done * 100 >= part * all).length;
  const told = useRef<{ id: string; isStarted: boolean; passed: number }>(null);
  const abandonedId = useRef<string>(null);

  const report = useEffectEvent((sessionId: string) => {
    if (told.current?.id !== sessionId) {
      told.current = {
        id: sessionId,
        isStarted: done > 0,
        passed: done > 0 ? passed : 0,
      };
    }

    if (isStarted && !told.current.isStarted) {
      told.current.isStarted = true;
      onStart?.();
    }

    for (const part of PARTS.slice(told.current.passed, passed)) {
      told.current.passed += 1;
      onProgress?.(part);
    }
  });

  useEffect(() => {
    if (all > 0) report(session.id);
  }, [session.id, all, isStarted, passed]);

  const reportLeaving = useEffectEvent(() => {
    const isUnderWay = isStarted && session.phase !== "short-results";

    if (!isUnderWay || abandonedId.current === session.id) return;

    abandonedId.current = session.id;
    onAbandon?.(done === all ? 100 : (PARTS[passed - 1] ?? 0));
  });

  useEffect(() => {
    const onPageHide = () => reportLeaving();

    window.addEventListener("pagehide", onPageHide);

    return () => {
      window.removeEventListener("pagehide", onPageHide);
      reportLeaving();
    };
  }, []);
};
