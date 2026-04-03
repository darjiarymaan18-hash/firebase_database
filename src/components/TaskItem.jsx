import React from "react";
import { db } from "../firebase/config";
import { ref, remove } from "firebase/database";

const TaskItem = ({ task }) => {
  const handleDelete = () => {
    const taskRef = ref(db, `tasks/${task.id}`);
    remove(taskRef);
  };

  return (
    <div>
      <span>{task.title}</span>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default TaskItem;

