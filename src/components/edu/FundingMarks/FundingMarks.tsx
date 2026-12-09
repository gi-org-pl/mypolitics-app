import { Trans, useLingui } from "@lingui/react/macro";

import fundingMarks from "@/assets/images/funding/fm-full-colour-1600.png";
import signFm from "@/assets/images/funding/fm-sign-fm.png";
import signKpp from "@/assets/images/funding/fm-sign-kpp.png";
import signNiw from "@/assets/images/funding/fm-sign-niw.png";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";

// The funding strip of every /edu page, above the footer: the official full
// set of signs of the youth fund grant (the Committee for Public
// Benefit, NIW-CRSO, the programme) with its funding sentence, as NIW-CRSO
// publishes it, on white; under it the clause on the authors' responsibility
// and the link to the description of the task on the foundation's site,
// which opens in a new tab. The white field is part of the marking: the
// guidelines want the full-colour set on white. On a phone the file's
// sentence would be too small to read, so its three signs are cut from the
// same file and wrap at 70 px each - the guidelines' smallest screen height,
// all of one size - and the sentence follows as text.
export const FundingMarks = () => {
  const { t } = useLingui();
  const linkLabel = t`O projekcie`;
  const sentence = t`Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego w ramach Rządowego Programu Fundusz Młodzieżowy na lata 2022–2033`;

  return (
    <section className="flex w-full flex-col items-center gap-4 rounded-3xl bg-white px-4 py-6 text-center md:px-8 md:py-8">
      <img
        src={fundingMarks}
        alt={sentence}
        width={1600}
        height={543}
        className="hidden h-auto w-full max-w-160 md:block"
      />
      <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:hidden">
        {[signKpp, signNiw, signFm].map((sign) => (
          <li key={sign}>
            <img src={sign} alt="" height={70} className="h-17.5 w-auto" />
          </li>
        ))}
      </ul>
      <p className="text-sm leading-5 font-bold text-gi-primary uppercase md:hidden">
        {sentence}
      </p>
      <p className="max-w-160 text-xs leading-4.5 text-gi-dark-gray">
        <Trans>
          Treści publikowane w ramach zadania wyrażają wyłącznie poglądy ich
          autorów i nie mogą być utożsamiane z oficjalnym stanowiskiem NIW-CRSO.
        </Trans>{" "}
        <a
          href={PATHS.generacjaInnowacjaGrants}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t`${linkLabel} (otwiera się w nowej karcie)`}
          className={`rounded-sm font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
        >
          {linkLabel}
        </a>
      </p>
    </section>
  );
};
