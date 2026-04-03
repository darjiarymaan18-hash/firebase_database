import React, { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { ref, onValue } from "firebase/database";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const taskRef = ref(db, "tasks");

    onValue(taskRef, (snapshot) => {
      const data = snapshot.val();
      const taskArray = [];

      for (let id in data) {
        taskArray.push({ id, ...data[id] });
      }

      setTasks(taskArray);
    });
  }, []);

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;


