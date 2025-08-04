import Swal from "sweetalert2";
import "./TaskItem.css";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

const TaskItem = ({ task, getAllTasks }) => {
  return (
    <div className="item d-flex justify-content-between align-items-center list-group-item gap-4 task">
      <div className="d-flex align-items-center gap-3">
        <div>
          <input
            type="checkbox"
            className="form-check-input input-check"
            checked={task.completed}
            onChange={() => {
              fetch(`http://localhost:3001/api/tasks/${task.id}`, {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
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
                    throw new Error(
                      "Error al actualizar la tarea" + response.status
                    );
                  }
                  return response.json();
                })
                .then((/*updatedTask*/) => {
                  //console.log("Tarea editada:", updatedTask);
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
            }}
          />
        </div>
        <div>
          <div className="mb-2 task-name">
            <strong>{task.title}</strong>
          </div>
          <div>
            <em>{task.description}</em>
          </div>
        </div>
      </div>
      <div className="d-flex gap-2 buttons">
        <button className="btn btn-warning edit" onClick={() => {}}>
          <FaEdit />
        </button>
        <button
          className="btn btn-danger delete"
          onClick={() => {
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
                  throw new Error(
                    "Error al eliminar la tarea" + response.status
                  );
                }
                return response.json();
              })
              .then((/*deletedTask*/) => {
                //console.log("Tarea eliminada:", deletedTask);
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
          }}
        >
          <RiDeleteBin6Line />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
