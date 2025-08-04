import TaskItem from "../TaskItem/TaskItem";
import "./TasksList.css";

const TasksList = ({ tasksList, getAllTasks }) => {
  return (
    <div className="list-group task-list mx-auto">
      {tasksList &&
        tasksList.map((task) => {
          return (
            <TaskItem task={task} key={task.id} getAllTasks={getAllTasks} />
          );
        })}
    </div>
  );
};

export default TasksList;
