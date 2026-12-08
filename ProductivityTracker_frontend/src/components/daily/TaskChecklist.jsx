
function TaskChecklist({ title, tasks, setTasks, onAddTask, showAddButton = false }) {

  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((item) =>
        item.id === id
          ? { ...item, done: !item.done }
          : item
      )
    );
  }

  function handleRightClick(e, item) {
    e.preventDefault();

    if (!item.done) {
      const confirmed = window.confirm(
        `Mark "${item.title}" as completed?`
      );

      if (confirmed) {
        setTasks((previousTasks) =>
          previousTasks.map((task) =>
            task.id === item.id
              ? { ...task, done: true }
              : task
          )
        );
      }
    }
  }

  return (
    <section className="task-card">
      <div className="section-heading">
        <strong>{title}</strong>

        {showAddButton ? (
          <button className="add-task" onClick={onAddTask}>
            Add Task <b>+</b>
          </button>
        ) : (
          <span>Checklist</span>
        )}
      </div>

      {tasks.map((item) => (
        <label
          className="task-row"
          key={item.id}
          onContextMenu={(e) => handleRightClick(e, item)}
          title="Right-click to mark as completed"
        >
          <input
            type="checkbox"
            checked={item.done}
            onChange={() => toggleTask(item.id)}
          />

          <span className={item.done ? "completed" : ""}>
            {item.title}
          </span>
        </label>
      ))}
    </section>
  );
}

export default TaskChecklist;
