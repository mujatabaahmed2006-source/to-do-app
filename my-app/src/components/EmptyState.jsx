
import React from "react";

function EmptyState({ message = "No tasks found!" }) {
  return (
    <div className="empty-state">

      <h3>{message}</h3>

      <p>
        You don't have any tasks here.
        Add a new task to get started!
      </p>

    </div>
  );
}

export default EmptyState;
