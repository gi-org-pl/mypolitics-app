import { useState } from "react";

import { AnswerList } from "@/components/editor/AnswerList/AnswerList";
import { SCALE_ANSWERS } from "@/components/editor/AnswerList/AnswerList.fixtures";
import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { EditorSortableList } from "@/components/editor/EditorSortableList/EditorSortableList";
import type { CategoryOption } from "@/types/editor";

import { QuestionCard } from "./QuestionCard";
import type {
  QuestionCardPanel,
  QuestionCardQuestion,
  QuestionCardTab,
} from "./QuestionCard.types";

// The questions of the V8 frame "Desktop / Pytania", in the source
// language.
export const QUESTION_CATEGORIES: CategoryOption[] = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
  { id: "local", name: "Samorząd" },
];

export const QUESTIONS: QuestionCardQuestion[] = [
  {
    id: "q1",
    number: 1,
    text: "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
    explanation: "",
    categoryId: "transport",
    answerCount: 4,
  },
  {
    id: "q2",
    number: 2,
    text: "Miasto powinno budować nowe parkingi zamiast ścieżek rowerowych.",
    explanation: "",
    categoryId: "transport",
    answerCount: 4,
  },
  {
    id: "q3",
    number: 3,
    text: "Miasto może zaciągnąć kredyt na budowę nowej linii tramwajowej.",
    explanation:
      "Kredyt spłaca się z budżetu miasta przez kolejne lata, także po końcu kadencji.",
    categoryId: "finance",
    answerCount: 4,
  },
  {
    id: "q6",
    number: 6,
    text: "",
    explanation: "",
    categoryId: "local",
    answerCount: 0,
  },
];

// What "Do uzupełnienia" says about the V8 questions that miss something.
export const QUESTION_ISSUES: Record<string, string[]> = {
  q2: ["Żadna odpowiedź nie wpływa na wynik"],
  q6: ["Wpisz treść pytania"],
};

// The answers sub-tab as the list gives it: the real answer list, holding
// what is typed. The matching sub-tab is the list's too and stays empty
// here.
const AnswersPanel = () => {
  const [answers, setAnswers] = useState(SCALE_ANSWERS);

  return (
    <AnswerList
      questionId="q"
      answers={answers}
      onTextChange={(id, text) =>
        setAnswers((list) =>
          list.map((answer) =>
            answer.id === id ? { ...answer, text } : answer,
          ),
        )
      }
      onStepChange={() => undefined}
      onWeightChange={() => undefined}
      onReorder={() => undefined}
      onAdd={() => undefined}
      onAddScale={() => undefined}
    />
  );
};

export const renderQuestionPanel = (panel: QuestionCardPanel) =>
  panel === "answers" ? <AnswersPanel /> : null;

// Cards the way the list of Pytania holds them: one open at a time, the
// open one's sub-tab, the texts typed in place, the moves between
// categories and the order kept, the cards moved by their grips.
export const QuestionCardList = ({
  questions = QUESTIONS,
  categories = QUESTION_CATEGORIES,
  issues = QUESTION_ISSUES,
  initialExpandedId = null,
  isReadOnly = false,
}: {
  questions?: QuestionCardQuestion[];
  categories?: CategoryOption[];
  issues?: Record<string, string[]>;
  initialExpandedId?: string | null;
  isReadOnly?: boolean;
}) => {
  const [list, setList] = useState(questions);
  const [expandedId, setExpandedId] = useState(initialExpandedId);
  const [tab, setTab] = useState<QuestionCardTab>("answers");
  const reorder = (ids: string[]) =>
    setList((current) =>
      ids.map(
        (id) =>
          current.find(
            (question) => question.id === id,
          ) as QuestionCardQuestion,
      ),
    );
  const change = (id: string, patch: Partial<QuestionCardQuestion>) =>
    setList((current) =>
      current.map((question) =>
        question.id === id ? { ...question, ...patch } : question,
      ),
    );

  return (
    <EditorDragAndDrop
      onDrop={(action) => {
        if (action.type !== "reorder") return;

        const ids = list.map(({ id }) => id);
        const next = ids.filter((id) => id !== action.activeId);

        next.splice(ids.indexOf(action.overId), 0, action.activeId);
        reorder(next);
      }}
    >
      <div className="flex w-full flex-col gap-3">
        <EditorSortableList
          listId="questions"
          ids={list.map(({ id }) => id)}
          getLabel={(id) =>
            `Pytanie ${list.findIndex((each) => each.id === id) + 1}`
          }
          onReorder={reorder}
          renderItem={(id, controls) => {
            const question = list.find((each) => each.id === id);

            return (
              question && (
                <QuestionCard
                  question={question}
                  controls={controls}
                  categories={categories}
                  issues={issues[question.id]}
                  isExpanded={question.id === expandedId}
                  tab={tab}
                  isReadOnly={isReadOnly}
                  renderPanel={renderQuestionPanel}
                  onExpandedChange={(isExpanded) =>
                    setExpandedId(isExpanded ? question.id : null)
                  }
                  onTabChange={setTab}
                  onTextChange={(text) => change(question.id, { text })}
                  onExplanationChange={(explanation) =>
                    change(question.id, { explanation })
                  }
                  onCategoryChange={(categoryId) =>
                    change(question.id, { categoryId })
                  }
                  onDuplicate={() => undefined}
                  onDelete={() =>
                    setList((current) =>
                      current.filter(({ id }) => id !== question.id),
                    )
                  }
                />
              )
            );
          }}
        />
      </div>
    </EditorDragAndDrop>
  );
};
