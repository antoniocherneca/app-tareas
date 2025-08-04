import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import "./TaskForm.css";

const TaskForm = ({ getAllTasks }) => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [completedTask, setCompletedTask] = useState(false);
  const firstInput = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const task = {
      title: taskTitle,
      description: taskDescription,
      completed: completedTask,
    };

    fetch("http://localhost:3001/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    })
      .then((response) => {
        if (!response.ok) {
          Swal.fire({
            text: "Error al crear la tarea",
            timer: 2000,
            icon: "error",
            allowEscapeKey: true,
            showConfirmButton: false,
          });
          throw new Error("Error al crear la tarea: " + response.status);
        }
        return response.json();
      })
      .then((/*data*/) => {
        //console.log("Tarea creada:", data);
        getAllTasks();
        setTaskTitle("");
        setTaskDescription("");
        setCompletedTask(false);
      });
    Swal.fire({
      text: "Tarea creada correctamente",
      timer: 2000,
      icon: "success",
      allowEscapeKey: true,
      showConfirmButton: false,
    });
  };

  const handleTaskTitle = (e) => {
    setTaskTitle(e.target.value);
  };

  const handleTaskDescription = (e) => {
    setTaskDescription(e.target.value);
  };

  useEffect(() => {
    firstInput.current.focus();
  }, []);

  return (
    <form className="mx-auto" onSubmit={handleSubmit}>
      <div className="input-group my-3 d-flex align-items-center justify-content-between gap-3">
        <div className="inputs-text">
          <input
            type="text"
            placeholder="Ingrese el nombre de la tarea"
            name="task"
            id="task"
            className="form-control mb-2"
            onChange={handleTaskTitle}
            value={taskTitle}
            ref={firstInput}
            autoFocus
          />
          <textarea
            placeholder="Ingrese la descripción de la tarea"
            rows={4}
            name="description"
            id="description"
            className="form-control mb-2"
            onChange={handleTaskDescription}
            value={taskDescription}
          ></textarea>
        </div>
        <button className="btn btn-primary mb-4" type="submit">
          Guardar Tarea
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
