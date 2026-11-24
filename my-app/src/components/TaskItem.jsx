
import React, { useState } from "react";

function TaskItem({ task, deleteTask, editTask, toggleTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const handleEdit = () => {
    if (!newTitle.trim()) {
      alert("Task cannot be empty!");
      return;
    }

    editTask(task.id, newTitle.trim());
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>

      {isEditing ? (
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
      ) : (
        <span>{task.title}</span>
      )}

      <button
        className="complete-btn"
        onClick={() => toggleTask(task.id)}
      >
        {task.completed ? "Undo" : "Complete"}
      </button>

      {isEditing ? (
        <button onClick={handleEdit}>Save</button>
      ) : (
        <button
          className="edit-btn"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
      )}

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default TaskItem;
