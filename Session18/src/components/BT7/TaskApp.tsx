import React, { useReducer, useState } from "react";
import "./TaskApp.css";

// Định nghĩa kiểu Task
interface Task {
  id: number;
  name: string;
}

// Các loại action
type Action =
  | { type: "ADD_TASK"; payload: string }
  | { type: "DELETE_TASK"; payload: number };

// Reducer quản lý state
const taskReducer = (state: Task[], action: Action): Task[] => {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask: Task = {
        id: Date.now(),
        name: action.payload,
      };
      return [...state, newTask];
    }
    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);
    default:
      return state;
  }
};

// Component chính
const TaskApp: React.FC = () => {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [taskName, setTaskName] = useState("");

  const handleAddTask = () => {
    if (taskName.trim() === "") return;
    dispatch({ type: "ADD_TASK", payload: taskName });
    setTaskName("");
  };

  const handleDeleteTask = (id: number) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  return (
    <div className="app">
      <h1>Todo List</h1>
      <div className="input-container">
        <input
          type="text"
          placeholder="Nhập công việc..."
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button onClick={handleAddTask}>Thêm</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.name}</span>
            <button onClick={() => handleDeleteTask(task.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskApp;
