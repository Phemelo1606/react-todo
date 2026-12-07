import { Add } from "reicon-react";

type AddTaskButtonProps = {
  onClick: () => void;
};

function AddTaskButton({ onClick }: AddTaskButtonProps) {
  return (
    <button className="addNote" id="addNote" onClick={onClick}>
      <Add size={30} className="Add" />
    </button>
  );
}

export default AddTaskButton;
