import type { Todo } from "../types/types";
import TodoItem from "./TodoItem";

type TodoListProps = {
  tasks: Todo[];
  onToggleCompleted: (taskId: string) => void;
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
};

function TodoList({
  tasks,
  onToggleCompleted,
  onEditTask,
  onDeleteTask,
}: TodoListProps) {
  return (
    <div className="list">
      {tasks.map((task) => (
        <TodoItem
          key={task.taskId}
          task={task}
          onToggleCompleted={onToggleCompleted}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}

export default TodoList;
