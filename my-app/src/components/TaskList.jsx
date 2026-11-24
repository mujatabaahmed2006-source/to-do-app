
import React from "react";
import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  deleteTask,
  editTask,
  toggleTask,
}) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          editTask={editTask}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
