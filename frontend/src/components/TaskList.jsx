function TaskList({ tasks, updateTask, deleteTask }) {
  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task._id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => updateTask(task._id, { completed: !task.completed })}
            />
            <input
              type="text"
              value={task.title}
              onChange={(e) => updateTask(task._id, { title: e.target.value })}
              className={`bg-transparent border-none focus:outline-none ${task.completed ? "line-through text-gray-400" : ""}`}
            />
          </div>
          <button
            onClick={() => deleteTask(task._id)}
            className="text-red-500 hover:text-red-700"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
