import { useEffect, useMemo, useState } from "react";

const API = "/api/tasks";
const emptyForm = { title: "", description: "", priority: "medium", status: "todo", dueDate: "" };
const COLUMNS = [
  { key: "todo", label: "To Do" },
  { key: "in-progress", label: "In Progress" },
  { key: "done", label: "Done" }
];

const isOverdue = (t) => {
  if (!t.dueDate || t.status === "done") return false;
  return new Date(t.dueDate).toISOString().slice(0, 10) < new Date().toISOString().slice(0, 10);
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [filters, setFilters] = useState({ status: "", priority: "", q: "" });
  const [view, setView] = useState("board");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const p = new URLSearchParams();
      if (filters.status) p.set("status", filters.status);
      if (filters.priority) p.set("priority", filters.priority);
      if (filters.q.trim()) p.set("q", filters.q.trim());
      const res = await fetch(`${API}?${p.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load tasks");
      setTasks(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTasks(); }, [filters.status, filters.priority]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const todo = tasks.filter((t) => t.status === "todo").length;
    const inProg = tasks.filter((t) => t.status === "in-progress").length;
    const done = tasks.filter((t) => t.status === "done").length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, todo, inProg, done, pct };
  }, [tasks]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Please enter a task title.");
    setError("");
    try {
      const res = await fetch(editingId ? `${API}/${editingId}` : API, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, dueDate: form.dueDate || null })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setForm(emptyForm);
      setEditingId(null);
      loadTasks();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEdit = (t) => {
    setEditingId(t._id);
    setForm({
      title: t.title,
      description: t.description || "",
      priority: t.priority,
      status: t.status,
      dueDate: t.dueDate ? t.dueDate.slice(0, 10) : ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStatusToggle = async (t) => {
    const next = t.status === "todo" ? "in-progress" : t.status === "in-progress" ? "done" : "todo";
    const res = await fetch(`${API}/${t._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next })
    });
    if (res.ok) loadTasks();
  };

  const handleDelete = async (t) => {
    if (!window.confirm(`Delete "${t.title}"?`)) return;
    const res = await fetch(`${API}/${t._id}`, { method: "DELETE" });
    if (res.ok) loadTasks();
  };

  const renderCard = (t) => (
    <div key={t._id} className={`card ${t.priority}`}>
      <div className="card-top">
        <div className={`card-title ${t.status === "done" ? "done" : ""}`}>{t.title}</div>
      </div>
      {t.description && <p className="card-desc">{t.description}</p>}
      <div className="badges">
        <span className={`badge b-${t.priority}`}>{t.priority}</span>
        <span className={`badge b-${t.status}`}>{t.status}</span>
        {t.dueDate && (
          <span className={`badge ${isOverdue(t) ? "b-overdue" : "b-todo"}`}>
            {isOverdue(t) ? "Overdue " : "Due "}{t.dueDate.slice(0, 10)}
          </span>
        )}
      </div>
      <div className="row" style={{ marginTop: "0.2rem" }}>
        <button onClick={() => handleStatusToggle(t)}>Move Next →</button>
        <button onClick={() => handleEdit(t)}>Edit</button>
        <button className="btn-danger" onClick={() => handleDelete(t)}>Delete</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <header className="hero">
        <div>
          <h1>TaskFlow Workspace</h1>
          <p>Plan, prioritize, and ship tasks with Kanban & list views</p>
        </div>
        <div className="progress-wrap">
          <div style={{ fontSize: "0.85rem", color: "#e0e7ff" }}>Completion: <strong>{stats.pct}%</strong></div>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${stats.pct}%` }} /></div>
        </div>
      </header>

      <section className="stats">
        <div className="stat"><div className="label">Total Tasks</div><div className="value">{stats.total}</div></div>
        <div className="stat"><div className="label">To Do</div><div className="value">{stats.todo}</div></div>
        <div className="stat"><div className="label">In Progress</div><div className="value" style={{ color: "#2563eb" }}>{stats.inProg}</div></div>
        <div className="stat"><div className="label">Completed</div><div className="value" style={{ color: "#059669" }}>{stats.done}</div></div>
      </section>

      {error && <div className="error">{error}</div>}

      <section className="panel">
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="row">
            <input className="grow" placeholder="Task title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </div>
          <div className="row">
            <textarea className="grow" rows={2} placeholder="Short description (optional)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <button type="submit" className="btn-primary">{editingId ? "Update Task" : "+ Add Task"}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="row grow">
            <input className="grow" placeholder="Search by title..." value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
            <button type="button" onClick={loadTasks}>Search</button>
            <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
              <option value="">All statuses</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
              <option value="">All priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="row">
            <button type="button" className={`btn-tab ${view === "board" ? "active" : ""}`} onClick={() => setView("board")}>Board</button>
            <button type="button" className={`btn-tab ${view === "list" ? "active" : ""}`} onClick={() => setView("list")}>List</button>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="empty">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="panel empty">No tasks yet. Create your first task above.</div>
      ) : view === "board" ? (
        <div className="board">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);
            return (
              <div key={col.key} className="column">
                <div className="col-head">
                  <span>{col.label}</span>
                  <span className="count">{colTasks.length}</span>
                </div>
                <div className="list">
                  {colTasks.length === 0 ? <div className="empty" style={{ padding: "1rem 0" }}>Empty</div> : colTasks.map(renderCard)}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="list">{tasks.map(renderCard)}</div>
      )}
    </div>
  );
}