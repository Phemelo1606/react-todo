import { Moon } from "reicon-react";
import type { TodoFilter } from "../types/types";

type TodoHeaderProps = {
  searchTerm: string;
  todoFilter: TodoFilter;
  canDeleteAll: boolean;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: TodoFilter) => void;
  onDeleteAll: () => void;
};

function TodoHeader({
  searchTerm,
  todoFilter,
  canDeleteAll,
  onSearchChange,
  onFilterChange,
  onDeleteAll,
}: TodoHeaderProps) {
  return (
    <div className="header">
      <div className="search">
        <input
          type="search"
          placeholder="Search Note"
          aria-label="Search tasks"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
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
              onFilterChange(filter);
            }
          }}>
          <option value="all">ALL</option>
          <option value="completed">Complete</option>
          <option value="incomplete">Incomplete</option>
        </select>
        <button
          type="button"
          className="delete-all"
          onClick={onDeleteAll}
          disabled={!canDeleteAll}>
          Delete all
        </button>
        <button className="theme">
          <Moon size={24} className="Moon" />
        </button>
      </div>
    </div>
  );
}

export default TodoHeader;
