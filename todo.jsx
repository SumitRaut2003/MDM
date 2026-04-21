import { useState, useEffect } from "react";
import "./todo.css";

export default function Todo() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [filter, setFilter] = useState("all"); // all, completed, pending

  const STORAGE_KEY = "todoList";

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (savedTasks) {
      try {
        setList(JSON.parse(savedTasks));
      } catch (error) {
        console.error("Error loading tasks:", error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }, [list]);

  // Event: Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };
    setList([...list, newTask]);
    setTask("");
  };

  // Event: Input Change
  const handleChange = (e) => {
    setTask(e.target.value);
  };

  // Event: Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit(e);
  };

  // Event: Delete Task
  const deleteTask = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  // Event: Toggle Task Completion
  const toggleComplete = (id) => {
    setList(
      list.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  // Event: Start Editing
  const startEdit = (id, text) => {
    setEditingId(id);
    setEditValue(text);
  };

  // Event: Save Edit
  const saveEdit = (id) => {
    if (editValue.trim() === "") return;
    setList(
      list.map((item) =>
        item.id === id ? { ...item, text: editValue } : item,
      ),
    );
    setEditingId(null);
    setEditValue("");
  };

  // Event: Cancel Edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  // Event: Edit Key Down
  const handleEditKeyDown = (e, id) => {
    if (e.key === "Enter") saveEdit(id);
    if (e.key === "Escape") cancelEdit();
  };

  // Filter tasks based on current filter
  const filteredList = list.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  });

  // Calculate stats
  const completedCount = list.filter((item) => item.completed).length;
  const totalCount = list.length;

  return (
    <div className="todo-wrapper">
      <div className="todo-container">
        <h2>📝 To-Do List</h2>

        {/* Progress Stats */}
        {totalCount > 0 && (
          <div className="todo-stats">
            <span>
              Progress: {completedCount} of {totalCount} completed
            </span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${(completedCount / totalCount) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        )}

        {/* Form Event Handling */}
        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />
          <button type="submit">Add</button>
        </form>

        {/* Filter Buttons */}
        <div className="todo-filters">
          <button
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({totalCount})
          </button>
          <button
            className={`filter-btn ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Pending ({totalCount - completedCount})
          </button>
          <button
            className={`filter-btn ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Task List */}
        {filteredList.length === 0 ? (
          <div className="todo-empty">
            {totalCount === 0
              ? "No tasks yet. Add one to get started! 🚀"
              : `No ${filter} tasks. ${filter === "pending" ? "All done! 🎉" : ""}`}
          </div>
        ) : (
          <ul className="todo-list">
            {filteredList.map((item) => (
              <li key={item.id} className={item.completed ? "completed" : ""}>
                {editingId === item.id ? (
                  <div className="edit-mode">
                    <input
                      type="text"
                      className="edit-input"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => handleEditKeyDown(e, item.id)}
                      autoFocus
                    />
                    <button
                      className="edit-save"
                      onClick={() => saveEdit(item.id)}
                    >
                      ✅
                    </button>
                    <button className="edit-cancel" onClick={cancelEdit}>
                      
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="task-content">
                      <button
                        className={`checkbox-btn ${
                          item.completed ? "checked" : ""
                        }`}
                        onClick={() => toggleComplete(item.id)}
                        title="Mark as complete"
                      >
                        {item.completed ? "✓" : "○"}
                      </button>
                      <span className="task-text">{item.text}</span>
                    </div>
                    <div className="task-actions">
                      <button
                        className="edit-btn"
                        onClick={() => startEdit(item.id, item.text)}
                        title="Edit task"
                      >
                        ✏️
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => deleteTask(item.id)}
                        title="Delete task"
                      >
                        🗑️
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
