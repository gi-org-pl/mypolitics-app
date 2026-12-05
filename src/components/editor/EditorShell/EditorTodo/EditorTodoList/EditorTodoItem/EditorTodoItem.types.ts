export interface EditorTodoItemProps {
  title: string; // what it is about: "Pytanie 2", "Wyniki: Ranking"
  message: string; // what is left: "Wpisz treść pytania"
  isBlocking: boolean; // false for a soft limit, which only warns
  onSelect: () => void;
}
