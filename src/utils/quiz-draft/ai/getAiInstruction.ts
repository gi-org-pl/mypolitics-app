// The instruction as it is written, read as text. If it moves, this path
// moves with it.
const SOURCE = "/content/ai/quiz-instruction.pl.md";
const SOURCES = import.meta.glob<string>("/content/ai/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
});

// The instruction an author gives an AI assistant to write a quiz with them:
// the Markdown of `content/ai/quiz-instruction.pl.md`, as it is written. It
// carries its own version under its heading.
export const getAiInstruction = (): string => {
  const instruction = SOURCES[SOURCE];

  if (instruction === undefined) throw new Error(`No instruction "${SOURCE}"`);

  return instruction;
};
