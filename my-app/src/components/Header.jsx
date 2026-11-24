function Header({ totalTasks, completedTasks, pendingTasks }) {
  return (
    <header className="header">
      <h1>My To-Do App</h1>
      <p>Organize your daily tasks</p>

      <div className="stats">
        <div className="stat-card">
          <h3>{totalTasks}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h3>{pendingTasks}</h3>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <h3>{completedTasks}</h3>
          <p>Completed</p>
        </div>
      </div>
    </header>
  );
}

export default Header;