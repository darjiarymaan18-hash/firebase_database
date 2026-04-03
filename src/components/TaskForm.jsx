import React, { useState } from "react";
import { db } from "../firebase/config";
import { ref, push } from "firebase/database";

const TaskForm = () => {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task === "") return;

    const taskRef = ref(db, "tasks");
    push(taskRef, {
      title: task
    });

    setTask("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TaskForm;


