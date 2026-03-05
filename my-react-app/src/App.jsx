import { useState } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [tasks, setTasks] = useState([]);
  const addTask = (task) => {
    console.log("Task received:", task);
    setTasks(prevTasks => [...prevTasks, task]);
  };
  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((task, index) => index !== indexToDelete);
    setTasks(updatedTasks);  };
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<AddTask addTask={addTask} />} />
        <Route
          path="/view"
          element={<TaskList tasks={tasks} deleteTask={deleteTask} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;