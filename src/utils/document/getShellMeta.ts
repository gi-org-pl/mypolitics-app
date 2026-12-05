import { i18n } from "@lingui/core";
import type { MetaDescriptor } from "react-router";

import { RESULT_HEAD } from "@/constants/page-heads";

import { toPageMeta } from "./toPageMeta";

// The head of the empty shell of the app (`__spa-fallback.html`), which the
// host serves for every address that has no prerendered page. Most of them
// are results, the page people share most, so a link preview reads the head
// of a result: the quiz, never the result itself. Results may be indexed
// (owner, 2026-12-05: "indeksować też wyniki, nie zawierają danych
// osobowych"), so the shell does not ask not to be; it has no canonical
// address, as it serves many. Once the scripts run, the route of the address
// sets its own head: a result its canonical address, sign-in and not found
// their `noindex`.
export const getShellMeta = (): MetaDescriptor[] =>
  toPageMeta({
    title: i18n._(RESULT_HEAD.title),
    description: i18n._(RESULT_HEAD.description),
    isTitleStandalone: true,
  });
