function PriorityIcon(level) {
  if (level === "High") return <span>🔥</span>;
  if (level === "Normal") return <span>⭐</span>;
  if (level === "Low") return <span>🌿</span>;
  return null;
}

function TaskItem({ task, toggleComplete, removeTask }) {
  return (
    <div className={`task-item${task.completed ? " completed" : ""}`}>
      <span
        className={`checkbox${task.completed ? ' checked' : ''}`}
        onClick={() => toggleComplete(task.id)}
      ></span>
      <div className="task-content">
        <span className={`task-title${task.completed ? ' task-completed' : ''}`}>
          {task.text}
          <span className={`priority-badge priority-${(task.priority || 'Normal').toLowerCase()}`}>
            {PriorityIcon(task.priority)} {task.priority}
          </span>
        </span>
        <span className="task-date">
          {task.deadline
            ? "Due: " + new Date(task.deadline).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
            : "Created: " + new Date(task.created).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
        </span>
      </div>
      <button onClick={() => removeTask(task.id)}>🗑</button>
    </div>
  );
}

function TaskList({ tasks, toggleComplete, removeTask }) {
  return (
    <section className="task-list">
      {tasks.map(task =>
        <TaskItem
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          removeTask={removeTask}
        />
      )}
    </section>
  );
}
export { TaskList };
