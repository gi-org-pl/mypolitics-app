interface SceneVerdictProps {
  verdict: string;
  rule: string;
  isShown: boolean; // false = it keeps its room and waits for the picture
}

// The result in a few words, and why it is so. A screen reader gets both as
// soon as they are known.
export const SceneVerdict = ({ verdict, rule, isShown }: SceneVerdictProps) => (
  <div
    role="status"
    data-shown={isShown}
    className={`flex flex-col gap-1 text-gi-primary transition-opacity duration-200 motion-reduce:transition-none ${isShown ? "" : "opacity-0"}`}
  >
    <p className="text-xl leading-7 font-bold wrap-break-word">{verdict}</p>
    <p className="text-sm leading-5 text-pretty">{rule}</p>
  </div>
);
