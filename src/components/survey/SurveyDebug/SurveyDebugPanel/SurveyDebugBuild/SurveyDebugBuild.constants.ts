import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { BuildFactId } from "@/types/debug";

export const BUILD_FACT_LABELS: Record<BuildFactId, MessageDescriptor> = {
  mode: msg`Tryb builda`,
  api: msg`Adres API`,
  quizMocks: msg`Mocki quizów`,
  resultLink: msg`Wysyłka linku do wyniku`,
  answerCounts: msg`Statystyki odpowiedzi`,
};

// A flag of the build, on and off.
export const FLAG_LABELS: Record<"on" | "off", MessageDescriptor> = {
  on: msg`tak`,
  off: msg`nie`,
};
