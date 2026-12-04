import { msg } from "@lingui/core/macro";

import {
  type ResultsNoticeStatus,
  ResultsScreenStatus,
} from "../ResultsScreen.types";
import type { ResultsNotice } from "./ResultsScreenNotice.types";

// What the screen says in each state that has no result to show, and whether
// it offers to load again. Every notice is the heading of the page, announced
// when it appears.
export const RESULTS_NOTICES: Record<ResultsNoticeStatus, ResultsNotice> = {
  [ResultsScreenStatus.NotFound]: {
    title: msg`Nie znaleźliśmy takiego wyniku`,
    line: msg`Sprawdź, czy adres jest pełny.`,
    canRetry: false,
  },
  [ResultsScreenStatus.NotReady]: {
    title: msg`Wynik nie jest jeszcze gotowy`,
    canRetry: true,
  },
  [ResultsScreenStatus.Failed]: {
    title: msg`Nie udało się wczytać wyniku`,
    canRetry: true,
  },
  [ResultsScreenStatus.NotConfigured]: {
    title: msg`Ten quiz nie ma jeszcze widoku wyników`,
    canRetry: false,
  },
};
