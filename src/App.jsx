import React from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <div className="container">
        <h1>Firebase Task Manager</h1>
        
        <TaskForm />
        <TaskList />
      </div>
    </div>
  );
};

export default App;

