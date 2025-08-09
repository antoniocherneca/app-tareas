import { useEffect, useState } from "react";
import TasksList from "./components/TasksList/TasksList";
import TaskForm from "./components/TaskForm/TaskForm";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import "./App.css";

function App() {
  const [tasksList, setTasksList] = useState([]);
  const [updatedTask, setUpdatedTask] = useState(null);
  // const handleAddTask = (task) => {
  //   setTaskList([...taskList, task]);
  // };

  // const handleDeleteTask = (taskId) => {
  //   setTaskList(taskList.filter((task) => task.id !== taskId));
  // };

  useEffect(() => {
    getAllTasks();
  }, []);

  const getAllTasks = () => {
    fetch("http://localhost:3001/api/tasks")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error en la solicitud: " + response.status);
        } else if (response.status === 204) {
          setTasksList([]);
          return;
        }
        return response.json();
      })
      .then((data) => {
        setTasksList(data);
      })
      .catch((error) => {
        console.error("Error al obtener las tareas:", error);
      });
  };

  return (
    <div className="container my-4 principal">
      <h1 className="text-center mb-4">Mis tareas</h1>
      <TaskForm
        getAllTasks={getAllTasks}
        updatedTask={updatedTask}
        setUpdatedTask={setUpdatedTask}
      />
      <TasksList
        tasksList={tasksList}
        getAllTasks={getAllTasks}
        setUpdatedTask={setUpdatedTask}
      />
    </div>
  );
}

export default App;
