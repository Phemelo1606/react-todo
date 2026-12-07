export type Todo = {
  taskId: string;
  isCompleted: boolean;
  taskTitle: string;
  description: string;
  dueDate: string;
};

export type TodoFilter = "all" | "completed" | "incomplete";

export type searchBar = {
  value: string;
  placeholder?: string;
};

export type NewNoteModalProps = {
  isOpen: boolean;
  onCancel: () => void;
  onApply: (todo: Todo) => void;
};
