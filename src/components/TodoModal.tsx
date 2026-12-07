import type { RefObject, FormEvent } from "react";

type TodoModalProps = {
  isOpen: boolean;
  isEditing: boolean;
  taskTitle: string;
  taskDescription: string;
  taskDueDate: string;
  titleRef: RefObject<HTMLInputElement | null>;
  descriptionRef: RefObject<HTMLInputElement | null>;
  dueDateRef: RefObject<HTMLInputElement | null>;
  onChangeTitle: () => void;
  onChangeDescription: () => void;
  onChangeDueDate: () => void;
  onCancel: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

function TodoModal({
  isOpen,
  isEditing,
  taskTitle,
  taskDescription,
  taskDueDate,
  titleRef,
  descriptionRef,
  dueDateRef,
  onChangeTitle,
  onChangeDescription,
  onChangeDueDate,
  onCancel,
  onSubmit,
}: TodoModalProps) {
  if (!isOpen) return null;

  return (
    <div id="myForm" className="modal">
      <div className="modal-content" onClick={onCancel}>
        <form
          className="note-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          onClick={(event) => event.stopPropagation()}
          onSubmit={onSubmit}>
          <h2 id="note-modal-title" className="note-modal-title">
            {isEditing ? "EDIT NOTE" : "NEW NOTE"}
          </h2>

          <input
            ref={titleRef}
            className="note-modal-input"
            type="text"
            placeholder="Input your note..."
            aria-label="Note"
            value={taskTitle}
            onChange={onChangeTitle}
          />

          <input
            ref={descriptionRef}
            className="note-modal-input"
            type="text"
            placeholder="Describe your task..."
            aria-label="Note"
            value={taskDescription}
            onChange={onChangeDescription}
          />

          <input
            ref={dueDateRef}
            className="note-modal-input"
            type="date"
            placeholder="Due date..."
            aria-label="Note"
            value={taskDueDate}
            onChange={onChangeDueDate}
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
              {isEditing ? "SAVE" : "APPLY"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoModal;
