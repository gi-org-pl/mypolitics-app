import { PersonAvatar } from "@/components/results/PersonAvatar/PersonAvatar";

import type { AnswerChipProps } from "./AnswerChip.types";

// An answer as a chip, after the icons of the people who chose it; each icon
// is read out by its person's name.
export const AnswerChip = ({ text, people }: AnswerChipProps) => (
  <li className="flex min-w-0 items-center gap-1 rounded-full bg-gi-ash py-0.5 pr-2.5 pl-0.5 text-sm leading-5 font-bold text-gi-primary">
    <span className="flex -space-x-1.5">
      {people.map((person) => (
        <PersonAvatar key={person.id} person={person} size="tiny" />
      ))}
    </span>
    <span className="min-w-0 wrap-break-word">{text}</span>
  </li>
);
