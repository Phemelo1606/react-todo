import { Pen, Trash2 } from "reicon-react";
import type { Todo } from "../types/types";

type TodoItemProps = {
  task: Todo;
  onToggleCompleted: (taskId: string) => void;
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
};

function TodoItem({
  task,
  onToggleCompleted,
  onEditTask,
  onDeleteTask,
}: TodoItemProps) {
  return (
    <div className="todo-row">
      <div className="left">
        <input
          type="checkbox"
          className="check"
          checked={task.isCompleted}
          aria-label={`Mark ${task.taskTitle} as completed`}
          onChange={() => onToggleCompleted(task.taskId)}
        />
      </div>

      <div className="list-items">
        <div className={`middle${task.isCompleted ? " completed" : ""}`}>
          <h3>{task.taskTitle}</h3>
          {task.description && <p>{task.description}</p>}
          {task.dueDate && <p>{task.dueDate}</p>}
        </div>
      </div>

      <div className="icons">
        <button
          type="button"
          aria-label={`Edit ${task.taskTitle}`}
          onClick={() => onEditTask(task.taskId)}>
          <Pen size={24} />
        </button>
        <button
          type="button"
          aria-label={`Delete ${task.taskTitle}`}
          onClick={() => onDeleteTask(task.taskId)}>
          <Trash2 size={24} />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
