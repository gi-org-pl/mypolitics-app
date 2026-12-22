import questionMarkIcon from "@/assets/icons/question-mark.svg";

// What stands in the place of a result's image when nothing matches: a
// question mark on a disc, as large as `ResultRing`.
export const NoMatchMark = () => (
  <div className="relative size-[65px] shrink-0 rounded-full bg-gi-red/5">
    <div className="absolute inset-[5px] flex size-[55px] items-center justify-center rounded-full bg-white">
      <img
        src={questionMarkIcon}
        alt=""
        data-testid="results-header-question-mark"
      />
    </div>
  </div>
);
