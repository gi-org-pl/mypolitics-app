import { useLingui } from "@lingui/react";
import { useCallback } from "react";

import { ExampleBand } from "./ExampleBand/ExampleBand";
import { ExamplePerson } from "./ExamplePerson/ExamplePerson";
import { ExampleReport } from "./ExampleReport/ExampleReport";
import { ExampleStage } from "./ExampleStage/ExampleStage";
import { STAGE_SIDE_CLASS_NAMES } from "./ExampleStory.constants";
import type { ExampleStoryProps } from "./ExampleStory.types";
import { useExampleOrientations } from "./utils/useExampleOrientations";
import { useExampleStep } from "./utils/useExampleStep";

// The story of one group: six people under the title of a quiz, the
// orientations their answers give them, their way to their places in the
// result, and the report in the place where they stood. From the tablet up
// the group stands beside the result, on a phone under it. The people are
// laid over both, so that they can cross: `--stage` is the side of the square
// they are placed in, `--stage-left` its left edge, `--foot` the height of the
// row under it. The result is as tall as it is wide whatever its kind, so
// every example is as tall as the others. The people and the result are a
// picture; assistive technology gets the story in words.
export const ExampleStory = ({
  example,
  isPlaying,
  onEnd,
}: ExampleStoryProps) => {
  const { i18n } = useLingui();
  const { id, slug, title, description, people, stage } = example;
  const orientations = useExampleOrientations(example.orientations);
  const step = useExampleStep(
    isPlaying,
    useCallback(() => onEnd(id), [id, onEnd]),
  );

  return (
    <div data-testid="home-editor-example" data-step={step}>
      <ExampleBand
        slug={slug}
        title={i18n._(title)}
        orientations={orientations}
      />
      <p className="sr-only">{i18n._(description)}</p>
      <div className="p-4 md:p-6">
        <div className="@container mx-auto w-full max-w-80 md:max-w-none">
          <div
            className={`relative grid w-full gap-4 [--foot:4.5rem] [--stage-left:0rem] md:grid-cols-[minmax(0,1fr)_19rem] md:gap-8 md:[--foot:100%] md:[--stage-left:calc(100%-19rem)] ${STAGE_SIDE_CLASS_NAMES[stage.kind]}`}
          >
            <div aria-hidden="true" className="aspect-square md:order-last">
              <ExampleStage
                stage={stage}
                orientations={orientations}
                hasResults={step > 1}
              />
            </div>
            <ExampleReport
              orientations={orientations}
              people={people}
              isShown={step > 2}
            />
            {people.map((person, index) => (
              <ExamplePerson
                key={`${person.left}-${person.top}`}
                person={person}
                orientation={example.orientations.find(
                  (orientation) => orientation.id === person.orientationId,
                )}
                index={index}
                hasAnswered={step > 0}
                isInPlace={step > 1}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
