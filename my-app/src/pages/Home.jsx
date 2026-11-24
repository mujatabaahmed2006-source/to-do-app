
import React from "react";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import EmptyState from "../components/EmptyState";

function Home({
  tasks,
  addTask,
  deleteTask,
  editTask,
  toggleTask,
  search,
  setSearch,
  filter,
  setFilter,
}) {

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && !task.completed) ||
      (filter === "completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="home-container">

      <h1>My Todo App</h1>
      <p>Manage your daily tasks easily.</p>

      {/* Add Task Form */}
      <TaskForm addTask={addTask} />

      {/* Search Bar */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* Filter Buttons */}
      <FilterButtons
        filter={filter}
        setFilter={setFilter}
      />

      {/* Display Tasks */}
      {filteredTasks.length === 0 ? (
        <EmptyState />
      ) : (
        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          editTask={editTask}
          toggleTask={toggleTask}
        />
      )}

    </div>
  );
}

export default Home;
