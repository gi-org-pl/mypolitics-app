import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import shortSetFm from "@/assets/images/funding/fm-short-set.png";
import signFm from "@/assets/images/funding/fm-sign-fm.png";
import signKpp from "@/assets/images/funding/fm-sign-kpp.png";
import signNiw from "@/assets/images/funding/fm-sign-niw.png";
import shortSetProo from "@/assets/images/funding/proo-short-set.png";
import prooSignKpp from "@/assets/images/funding/proo-sign-kpp.png";
import prooSignNiw from "@/assets/images/funding/proo-sign-niw.png";
import signProo from "@/assets/images/funding/proo-sign-proo.png";

// The official marking of one funding programme, as NIW-CRSO publishes it:
// the three signs of its full set (the Committee for Public Benefit, NIW-CRSO,
// the programme), cut to one height, and the funding sentence as text: who
// paid, and the programme. A picture is too small for the names of the full set
// and the sentence to be read, so it carries the official short set: one file
// with the same three signs, unchanged, for a white field.
export interface FundingMarksSet {
  source: MessageDescriptor;
  programme: MessageDescriptor;
  signs: string[];
  shortSet: string;
}

const NIW_SOURCE = msg`Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego`;

// The programmes whose marking the app shows, by the id of the funding tag
// of a quiz that carries it (QUIZ_FUNDING_TAGS). A new programme is one
// entry here, its files, and its tag.
export const FUNDING_MARKS = {
  fm: {
    source: NIW_SOURCE,
    programme: msg`w ramach Rządowego Programu Fundusz Młodzieżowy na lata 2022–2033`,
    signs: [signKpp, signNiw, signFm],
    shortSet: shortSetFm,
  },
  proo: {
    source: NIW_SOURCE,
    programme: msg`w ramach Rządowego Programu Rozwoju Organizacji Obywatelskich na lata 2018–2030 PROO`,
    signs: [prooSignKpp, prooSignNiw, signProo],
    shortSet: shortSetProo,
  },
} satisfies Record<string, FundingMarksSet>;
