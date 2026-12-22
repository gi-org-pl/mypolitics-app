import { useLingui } from "@lingui/react/macro";

interface ShortResultsAxisNameProps {
  name: string;
  leadName: string; // blank = nothing is said of the lead
  isTied?: boolean; // the sides are equal, which is said in place of the lead
}

// What a bar measures and who leads it, in the look of the full result, on a
// line each.
export const ShortResultsAxisName = ({
  name,
  leadName,
  isTied = false,
}: ShortResultsAxisNameProps) => {
  const { t } = useLingui();
  const lead = isTied ? t`Brak dopasowania` : leadName;

  return (
    <p className="min-w-0 text-base leading-5 font-bold wrap-break-word">
      {name && <span className="block text-gi-primary/60">{name}</span>}
      {lead && (
        <span className="block">
          {name && <span className="text-gi-primary/60">— </span>}
          {lead}
        </span>
      )}
    </p>
  );
};
