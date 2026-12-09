import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useSearchParams } from "react-router";
import "./App.css";
import "@fontsource/kanit";
import type { Todo, TodoFilter } from "./types/types";
import TodoModal from "./components/TodoModal";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";
import AddTaskButton from "./components/AddTaskButton";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") ?? "";
  const filterParam = searchParams.get("filter");
  const todoFilter: TodoFilter =
    filterParam === "completed" ||
    filterParam === "incomplete"
      ? filterParam
      : "all";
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

  const updateSearchParam = (
    key: "search" | "filter",
    value: string,
  ) => {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      if (value && value !== "all") nextParams.set(key, value);
      else nextParams.delete(key);
      return nextParams;
    });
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
          <TodoModal
            isOpen={showModal}
            isEditing={editingTaskId !== null}
            taskTitle={taskTitle}
            taskDescription={taskDescription}
            taskDueDate={taskDueDate}
            titleRef={titleRef}
            descriptionRef={descriptionRef}
            dueDateRef={DuedateRef}
            onChangeTitle={handleChangeTitle}
            onChangeDescription={handleChangeDescription}
            onChangeDueDate={handleChangeDueDate}
            onCancel={onCancel}
            onSubmit={handleSubmit}
          />

          <h1>TODO LIST</h1>

          <br />

          <TodoHeader
            searchTerm={searchTerm}
            todoFilter={todoFilter}
            canDeleteAll={todoList.length > 0}
            onSearchChange={(value) => updateSearchParam("search", value)}
            onFilterChange={(value) => updateSearchParam("filter", value)}
            onDeleteAll={handleDeleteAll}
          />
          <br />

          <TodoList
            tasks={visibleTasks}
            onToggleCompleted={handleToggleCompleted}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />

          <AddTaskButton
            onClick={() => {
              setEditingTaskId(null);
              setTaskTitle("");
              setTaskDescription("");
              setTaskDueDate("");
              setShowModal(true);
            }}
          />
        </div>
      </main>
    </>
  );
}

export default App;
