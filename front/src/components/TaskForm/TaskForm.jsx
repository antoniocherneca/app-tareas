import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import "./TaskForm.css";

const TaskForm = ({ getAllTasks, updatedTask, setUpdatedTask }) => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const firstInput = useRef(null);

  const saveTask = (task) => {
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
      .then(() => {
        getAllTasks();
        setTaskTitle("");
        setTaskDescription("");
      })
      .catch((error) => {
        console.error("Error al crear la tarea:", error);
      });

    Swal.fire({
      text: "Tarea creada correctamente",
      timer: 2000,
      icon: "success",
      allowEscapeKey: true,
      showConfirmButton: false,
    });
  };

  const editTask = (task) => {
    fetch(`http://localhost:3001/api/tasks/${updatedTask.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    })
      .then((response) => {
        if (!response.ok) {
          Swal.fire({
            text: "Error al actualizar la tarea",
            timer: 2000,
            icon: "error",
            allowEscapeKey: true,
            showConfirmButton: false,
          });
          throw new Error("Error al actualizar la tarea" + response.status);
        }
        return response.json();
      })
      .then(() => {
        getAllTasks();
        setTaskTitle("");
        setTaskDescription("");
      })
      .catch((error) => {
        console.error("Error al actualizar la tarea:", error);
      });

    Swal.fire({
      text: "Tarea actualizada correctamente",
      timer: 2000,
      icon: "success",
      allowEscapeKey: true,
      showConfirmButton: false,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const task = {
      id: updatedTask ? updatedTask.id : null,
      title: taskTitle,
      description: taskDescription ? taskDescription : "",
    };

    updatedTask ? editTask(task) : saveTask(task);
    setUpdatedTask(null);
  };

  const handleTaskTitle = (e) => {
    setTaskTitle(e.target.value);
  };

  const handleTaskDescription = (e) => {
    setTaskDescription(e.target.value);
  };

  useEffect(() => {
    firstInput.current.focus();
    if (updatedTask) {
      setTaskTitle(updatedTask.title);
      setTaskDescription(updatedTask.description);
    } else {
      setTaskTitle("");
      setTaskDescription("");
    }
  }, [updatedTask]);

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
            onFocus={(e) => e.currentTarget.select()}
            required
            autoFocus
          />
          <textarea
            placeholder="Ingrese la descripción de la tarea"
            rows={4}
            name="description"
            id="description"
            className="form-control mb-2"
            onChange={handleTaskDescription}
            onFocus={(e) => e.currentTarget.select()}
            value={taskDescription}
          ></textarea>
        </div>
        <button className="btn btn-primary mb-4" type="submit">
          {updatedTask === null ? "Guardar Tarea" : "Editar Tarea"}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
