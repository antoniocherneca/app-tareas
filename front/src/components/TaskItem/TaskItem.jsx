import Swal from "sweetalert2";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import "./TaskItem.css";

const TaskItem = ({ task, getAllTasks, setUpdatedTask }) => {
  const checkedCompleteTask = () => {
    fetch(`http://localhost:3001/api/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...task,
        completed: !task.completed,
      }),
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
        Swal.fire({
          text: "Tarea actualizada correctamente",
          timer: 2000,
          icon: "success",
          allowEscapeKey: true,
          showConfirmButton: false,
        });
      })
      .catch((error) => {
        console.error("Error al actualizar la tarea:", error);
      });
  };

  const deleteTask = () => {
    fetch(`http://localhost:3001/api/tasks/${task.id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          Swal.fire({
            text: "Error al eliminar la tarea",
            timer: 2000,
            icon: "error",
            allowEscapeKey: true,
            showConfirmButton: false,
          });
          throw new Error("Error al eliminar la tarea" + response.status);
        }
        return response.json();
      })
      .then(() => {
        getAllTasks();
        Swal.fire({
          text: "Tarea eliminada correctamente",
          timer: 2000,
          icon: "success",
          allowEscapeKey: true,
          showConfirmButton: false,
        });
      })
      .catch((error) => {
        console.error("Error al eliminar la tarea:", error);
      });
  };

  const convertDate = (fechaISO) => {
    const fecha = new Date(fechaISO);
    const fechaFormateada = fecha.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    return fechaFormateada;
  };

  const convertTime = (fechaISO) => {
    const fecha = new Date(fechaISO);
    const horaFormateada = fecha.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false, // Para formato de 24 horas
    });
    return horaFormateada;
  };

  return (
    <div className="item d-flex justify-content-between align-items-center list-group-item gap-4 task">
      <div className="d-flex align-items-center gap-3">
        <div>
          <input
            type="checkbox"
            className="form-check-input input-check"
            checked={task.completed}
            onChange={() => {
              checkedCompleteTask();
            }}
          />
        </div>
        <div>
          <div className="mt-2 task-name d-flex flex-column align-items-start gap-3">
            <span
              className={
                task.completed
                  ? "badge text-bg-success"
                  : "badge text-bg-secondary"
              }
            >
              {task.completed ? "Completada" : "Pendiente"}
            </span>
            <strong>{task.title}</strong>
          </div>
          <div className="mb-3">{task.description}</div>
          <div className="indicator-date">
            <em>
              Creada el {convertDate(task.createdAt)} a las{" "}
              {convertTime(task.createdAt)}
            </em>
          </div>
        </div>
      </div>
      <div className="d-flex gap-2 buttons">
        <button
          className="btn btn-warning edit"
          onClick={() => {
            setUpdatedTask(task); // pasa la tarea al formulario
          }}
        >
          <FaEdit />
        </button>
        <button
          className="btn btn-danger delete"
          onClick={() => {
            deleteTask();
          }}
        >
          <RiDeleteBin6Line />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
