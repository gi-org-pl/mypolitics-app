import type { QuizAboutAuthorProps } from "./QuizAboutAuthor.types";
import { toAuthorInitials } from "./utils/toAuthorInitials";

// One author of the quiz, as the small rows of the rest of the app: its
// picture in a circle - a logo keeps its colours, so the circle is white;
// without a picture, its initials - its name and the line under it.
export const QuizAboutAuthor = ({ author }: QuizAboutAuthorProps) => (
  <li className="flex min-w-0 items-center gap-3">
    <span
      className={`flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full ${author.imageUrl === undefined ? "bg-gi-ash" : "border border-gi-primary/12 bg-white"}`}
    >
      {author.imageUrl === undefined ? (
        <span
          aria-hidden="true"
          className="text-sm leading-5 font-bold text-gi-primary"
        >
          {toAuthorInitials(author.name)}
        </span>
      ) : (
        <img
          src={author.imageUrl}
          alt=""
          className="size-full object-contain p-1"
        />
      )}
    </span>
    <span className="flex min-w-0 flex-col">
      <span className="text-base leading-5.5 font-bold text-gi-primary">
        {author.name}
      </span>
      {author.description !== undefined && (
        <span className="text-sm leading-5 text-gi-dark-gray">
          {author.description}
        </span>
      )}
    </span>
  </li>
);
