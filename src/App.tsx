import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Pen, Trash2, Moon, Add } from "reicon-react";
import "./App.css";
import "@fontsource/kanit";
import type { Todo, TodoFilter } from "./types/types";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [todoFilter, setTodoFilter] = useState<TodoFilter>("all");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDueDate, setTaskDueDate] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLInputElement>(null);
  const DuedateRef = useRef<HTMLInputElement>(null);

  const handleChangeTitle = () => {
    setTaskTitle(titleRef.current?.value ?? "");
  };

  const handleChangeDescription = () => {
    setTaskDescription(descriptionRef.current?.value ?? "");
  };

  const handleChangeDueDate = () => {
    setTaskDueDate(DuedateRef.current?.value ?? "");
  };


  const handleDeleteTask = (taskId: string) => {
    setTodoList((prevTasks) =>
      prevTasks.filter((task) => task.taskId !== taskId),
    );
  };

  const handleToggleCompleted = (taskId: string) => {
    setTodoList((currentTasks) =>
      currentTasks.map((task) =>
        task.taskId === taskId
          ? { ...task, isCompleted: !task.isCompleted }
          : task,
      ),
    );
  };

  const handleDeleteAll = () => {
    setTodoList([]);
  };

  const handleEditTask = (taskId: string) => {
    const task = todoList.find((item) => item.taskId === taskId);
    if (!task) return;

    setEditingTaskId(taskId);
    setTaskTitle(task.taskTitle);
    setTaskDescription(task.description);
    setTaskDueDate(task.dueDate);
    setShowModal(true);
  };

  const addTask = () => {
    const taskId = uuidv4();
    console.log("Generated ID:", taskId);

    setTodoList((currentTasks) => [
      ...currentTasks,
      {
        taskId: taskId,
        isCompleted: false,
        taskTitle: taskTitle,
        description: taskDescription,
        dueDate: taskDueDate,
      },
    ]);
  };

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const visibleTasks = todoList.filter((task) => {
    const searchableText = [
      task.taskTitle,
      task.description,
      task.dueDate,
    ].join(" ").toLowerCase();
    const matchesSearch = searchableText.includes(normalizedSearchTerm);
    const matchesFilter =
      todoFilter === "all" ||
      (todoFilter === "completed" && task.isCompleted) ||
      (todoFilter === "incomplete" && !task.isCompleted);

    return matchesSearch && matchesFilter;
  });

  function showList() {
    return visibleTasks.map((task) => (
      <div className="todo-row" key={task.taskId}>
        <div className="left">
          <input
            type="checkbox"
            className="check"
            checked={task.isCompleted}
            aria-label={`Mark ${task.taskTitle} as completed`}
            onChange={() => handleToggleCompleted(task.taskId)}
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
            onClick={() => handleEditTask(task.taskId)}>
            <Pen size={24} />
          </button>
          <button
            type="button"
            aria-label={`Delete ${task.taskTitle}`}
            onClick={() => handleDeleteTask(task.taskId)}>
            <Trash2 size={24} />
          </button>
        </div>
      </div>
    ));
  }

  const onCancel = () => {
    setTaskTitle("");
    setTaskDescription("");
    setTaskDueDate("");
    setEditingTaskId(null);
    setShowModal(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (editingTaskId) {
      setTodoList((currentTasks) =>
        currentTasks.map((task) =>
          task.taskId === editingTaskId
            ? {
                ...task,
                taskTitle,
                description: taskDescription,
                dueDate: taskDueDate,
              }
            : task,
        ),
      );
    } else {
      addTask();
    }

    setTaskTitle("");
    setTaskDescription("");
    setTaskDueDate("");
    setEditingTaskId(null);
    setShowModal(false);
  };
  return (
    <>
      <main>
        <div className="container">
          {showModal && (
            <div id="myForm" className="modal">
              <div className="modal-content" onClick={onCancel}>
                <form
                  className="note-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="note-modal-title"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={handleSubmit}>
                  <h2 id="note-modal-title" className="note-modal-title">
                    {editingTaskId ? "EDIT NOTE" : "NEW NOTE"}
                  </h2>

                  <input
                    ref={titleRef}
                    className="note-modal-input"
                    type="text"
                    placeholder="Input your note..."
                    aria-label="Note"
                    value={taskTitle}
                    onChange={handleChangeTitle}
                  />

                  <input
                    ref={descriptionRef}
                    className="note-modal-input"
                    type="text"
                    placeholder="Describe your task..."
                    aria-label="Note"
                    value={taskDescription}
                    onChange={handleChangeDescription}
                  />

                  <input
                    ref={DuedateRef}
                    className="note-modal-input"
                    type="date"
                    placeholder="Due date..."
                    aria-label="Note"
                    value={taskDueDate}
                    onChange={handleChangeDueDate}
                  />

                  <div className="note-modal-actions">
                    <button
                      type="button"
                      className="note-modal-btn note-modal-btn-cancel"
                      onClick={onCancel}>
                      CANCEL
                    </button>
                    <button
                      type="submit"
                      className="note-modal-btn note-modal-btn-apply">
                      {editingTaskId ? "SAVE" : "APPLY"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <h1>TODO LIST</h1>

          <br />

          <div className="header">
            <div className="search">
              <input
                type="search"
                placeholder="Search Note"
                aria-label="Search tasks"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.currentTarget.value)}
              />
            </div>

            <div className="filter-section">
              <select
                id="filter"
                name="filter"
                aria-label="Filter tasks by completion"
                value={todoFilter}
                onChange={(event) => {
                  const filter = event.currentTarget.value;
                  if (
                    filter === "all" ||
                    filter === "completed" ||
                    filter === "incomplete"
                  ) {
                    setTodoFilter(filter);
                  }
                }}>
                <option value="all">ALL</option>
                <option value="completed">Complete</option>
                <option value="incomplete">Incomplete</option>
              </select>
              <button
                type="button"
                className="delete-all"
                onClick={handleDeleteAll}
                disabled={todoList.length === 0}>
                Delete all
              </button>
              <button className="theme">
                <Moon size={24} className="Moon" />
              </button>
            </div>
          </div>
          <br />

          <div className="list">{showList()}</div>

          <button
            className="addNote"
            id="addNote"
            onClick={() => {
              setEditingTaskId(null);
              setTaskTitle("");
              setTaskDescription("");
              setTaskDueDate("");
              setShowModal(true);
            }}>
            <Add size={30} className="Add" />
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
