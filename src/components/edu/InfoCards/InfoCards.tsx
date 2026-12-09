import { useId } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import type { InfoCardsProps } from "./InfoCards.types";
import { InfoCardsCard } from "./InfoCardsCard/InfoCardsCard";

// A section of short points under its heading, each a card in the look of a
// legal summary's point: one column on a phone, two from `md` and, unless
// asked for two, three from `lg`. On its own it is a white band with the
// landing page's column; bare, it sits in a page column that has them.
export const InfoCards = ({
  heading,
  items,
  columns = 3,
  isBare = false,
}: InfoCardsProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={isBare ? "w-full" : "w-full bg-white py-12 md:py-16"}
    >
      <div
        className={`${isBare ? "" : QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-4 md:gap-6`}
      >
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {heading}
        </h2>
        <ul
          className={`grid grid-cols-1 gap-3 text-gi-primary md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
        >
          {items.map((item) => (
            <InfoCardsCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
};
