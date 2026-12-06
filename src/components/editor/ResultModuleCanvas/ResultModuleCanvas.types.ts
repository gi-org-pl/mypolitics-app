import type { QuizDraftIssue } from "@/types/quiz-draft";
import type {
  ResolvedHeader,
  ResolvedModule,
  ResultModule,
} from "@/types/results";
import type { Survey } from "@/types/survey";

export interface ResultModuleCanvasProps {
  survey: Survey; // the draft as the result screen reads it (`toAppSurvey`)
  issues: readonly QuizDraftIssue[]; // of the draft: a module with one says what it is missing
  selectedModuleId?: string; // the module whose settings are open
  onSelect: (moduleId: string) => void; // the gear: highlights the module and opens its settings
  onReorder: (moduleIds: string[]) => void; // every module, the header first, in the new order
  onTitleChange: (moduleId: string, title: string) => void;
  onAdd: () => void; // on a phone, where the add panel is not beside the canvas
}

// A module of the canvas with what the sample result draws in it; nothing
// when it points at nothing yet.
export interface CanvasItem {
  module: ResultModule;
  resolved?: ResolvedModule;
}

export interface CanvasModules {
  header?: { module: ResultModule; resolved?: ResolvedHeader };
  start: CanvasItem[];
  end: CanvasItem[];
  orderedIds: string[]; // every module, in its order
}

export interface ModuleDescription {
  typeName: string; // "Ranking": the title of a module without one, the placeholder of its title field
  name: string; // its title, or the type's name: how buttons and lists name it
  hasTitleField: boolean; // its type has a title, typed in place
  notice: string; // what it is missing: "Brakuje: wybierz osie"
  emptyText: string; // the body of a module that points at nothing yet
}

// A module as a column draws it: with how it is named and whether
// "Do uzupełnienia" lists it.
export interface CanvasEntry extends CanvasItem {
  description: ModuleDescription;
  hasIssue: boolean;
}
