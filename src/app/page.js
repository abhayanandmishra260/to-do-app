"use client";

import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  // 1. Fetch todos when the page loads
  useEffect(() => {
    let ignore = false;

    async function loadTodos() {
      try {
        const response = await fetch("/api/todos", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load todos");
        }

        if (!ignore) {
          setTodos(data.todos);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadTodos();

    return () => {
      ignore = true;
    };
  }, []);

  // 2. Add a todo
  async function handleAdd(event) {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle) return;

    try {
      setError("");

      const response = await fetch("/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: cleanTitle,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setTodos((current) => [data.todo, ...current]);
      setTitle("");

    } catch (err) {
      setError(err.message);
    }
  }

  // 3. Mark a todo as completed or pending
  async function handleToggle(todo) {
    try {
      setError("");

      const response = await fetch(
        `/api/todos/${todo._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completed: !todo.completed,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setTodos((current) =>
        current.map((item) =>
          item._id === todo._id ? data.todo : item
        )
      );

    } catch (err) {
      setError(err.message);
    }
  }

  // 4. Start editing a todo
  function startEditing(todo) {
    setEditingId(todo._id);
    setEditingTitle(todo.title);
  }

  // 5. Save edited todo
  async function handleUpdate(event, id) {
    event.preventDefault();

    if (!editingTitle.trim()) {
      setError("Task title cannot be empty");
      return;
    }

    try {
      setError("");

      const response = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: editingTitle.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setTodos((current) =>
        current.map((item) =>
          item._id === id ? data.todo : item
        )
      );

      setEditingId(null);
      setEditingTitle("");

    } catch (err) {
      setError(err.message);
    }
  }

  // 6. Delete a todo
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setTodos((current) =>
        current.filter((item) => item._id !== id)
      );

    } catch (err) {
      setError(err.message);
    }
  }

  // 7. Filter tasks
  const filteredTodos = useMemo(() => {
    if (filter === "active") {
      return todos.filter((todo) => !todo.completed);
    }

    if (filter === "completed") {
      return todos.filter((todo) => todo.completed);
    }

    return todos;
  }, [todos, filter]);

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <main className="shell">

      <header className="hero">
        <p className="eyebrow">PERSONAL PRODUCTIVITY</p>
        <h1>
          My tasks, <span>in focus.</span>
        </h1>
        <p className="subtitle">
          Organise your day. One task at a time.
        </p>
      </header>

      <section className="app-card">

        <div className="stats">
          <div>
            <strong>{todos.length}</strong>
            <span>Total tasks</span>
          </div>

          <div>
            <strong>{todos.length - completedCount}</strong>
            <span>Remaining</span>
          </div>

          <div>
            <strong>{completedCount}</strong>
            <span>Completed</span>
          </div>
        </div>

        {/* Add task form */}
        <form className="add-form" onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={150}
          />

          <button type="submit">
            + Add task
          </button>
        </form>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {/* Filters */}
        <div className="filter-row">
          {["all", "active", "completed"].map((item) => (
            <button
              key={item}
              type="button"
              className={
                filter === item ? "filter active-filter" : "filter"
              }
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        {/* Task list */}
        <div className="todo-list">

          {loading ? (
            <p className="empty-message">Loading your tasks...</p>
          ) : filteredTodos.length === 0 ? (
            <div className="empty-message">
              <h3>Nothing here yet!</h3>
              <p>Add a task to get started.</p>
            </div>
          ) : (
            filteredTodos.map((todo) => (

              <div className="todo-item" key={todo._id}>

                {editingId === todo._id ? (

                  <form
                    className="edit-form"
                    onSubmit={(event) =>
                      handleUpdate(event, todo._id)
                    }
                  >
                    <input
                      value={editingTitle}
                      onChange={(e) =>
                        setEditingTitle(e.target.value)
                      }
                      autoFocus
                    />

                    <button type="submit" className="save-btn">
                      Save
                    </button>

                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </form>

                ) : (

                  <>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleToggle(todo)}
                      aria-label={`Mark ${todo.title} as ${
                        todo.completed ? "pending" : "completed"
                      }`}
                    />

                    <span
                      className={
                        todo.completed
                          ? "todo-title completed-title"
                          : "todo-title"
                      }
                    >
                      {todo.title}
                    </span>

                    <div className="actions">
                      <button
                        type="button"
                        onClick={() => startEditing(todo)}
                        aria-label="Edit task"
                        title="Edit"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(todo._id)}
                        aria-label="Delete task"
                        title="Delete"
                      >
                        Delete
                      </button>
                    </div>
                  </>

                )}

              </div>
            ))
          )}

        </div>
      </section>

      <footer>
        Made By Abhayanand Mishra from &hearts;
      </footer>

    </main>
  );
}