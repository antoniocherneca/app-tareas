import TaskItem from "../TaskItem/TaskItem";
import "./TasksList.css";

const TasksList = ({ tasksList, getAllTasks, setUpdatedTask }) => {
  return (
    <div className="list-group task-list mx-auto">
      {tasksList &&
        tasksList.map((task) => {
          //console.log(task);
          return (
            <TaskItem
              task={task}
              key={task.id}
              getAllTasks={getAllTasks}
              setUpdatedTask={setUpdatedTask}
            />
          );
        })}
    </div>
  );
};

export default TasksList;
