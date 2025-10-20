import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = process.env.REACT_APP_API || "http://localhost:5000/api";

function App() {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newProject, setNewProject] = useState("");
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    const res = await axios.get(`${API}/projects`);
    setProjects(res.data);
  }

  async function createProject() {
    if (!newProject) return;
    const res = await axios.post(`${API}/projects`, {
      name: newProject,
      description: "",
    });
    setProjects([res.data, ...projects]);
    setNewProject("");
  }

  async function selectProject(p) {
    setSelected(p);
    const res = await axios.get(`${API}/projects/${p._id}/tasks`);
    setTasks(res.data);
  }

  async function createTask() {
    if (!newTask || !selected) return;
    await axios.post(`${API}/projects/${selected._id}/tasks`, {
      title: newTask,
      description: "",
      status: "To Do",
    });
    setNewTask("");
    const res = await axios.get(`${API}/projects/${selected._id}/tasks`);
    setTasks(res.data);
  }

  function onDragStart(e, id) {
    e.dataTransfer.setData("text/plain", id);
  }

  async function onDrop(e, status) {
    const id = e.dataTransfer.getData("text/plain");
    await axios.put(`${API}/tasks/${id}`, { status });
    const res = await axios.get(`${API}/projects/${selected._id}/tasks`);
    setTasks(res.data);
  }

  async function summarize() {
    if (!selected) return;
    try {
      setLoading("Summarizing project...");
      const r = await axios.post(`${API}/projects/${selected._id}/summarize`);
      alert("🧠 Project Summary:\n\n" + (r.data.text || "No response"));
    } catch {
      alert("❌ AI Summarization failed. Check backend logs or API key.");
    } finally {
      setLoading(null);
    }
  }

  async function ask() {
    if (!selected) return;
    const q = prompt("Ask a question about this project:");
    if (!q) return;
    try {
      setLoading("Thinking...");
      const r = await axios.post(`${API}/projects/${selected._id}/ask`, { question: q });
      alert("💬 AI Response:\n\n" + (r.data.text || "No response"));
    } catch {
      alert("❌ AI Question failed. Check backend logs or API key.");
    } finally {
      setLoading(null);
    }
  }

  const columns = ["To Do", "In Progress", "Done"];

  return (
    <div className="container">
      {loading && <div className="loading-overlay">⏳ {loading}</div>}

      <aside className="sidebar">
        <h2>Projects</h2>
        <div className="input-group">
          <input
            value={newProject}
            onChange={(e) => setNewProject(e.target.value)}
            placeholder="New project"
          />
          <button onClick={createProject}>＋</button>
        </div>
        <ul>
          {projects.map((p) => (
            <li
              key={p._id}
              onClick={() => selectProject(p)}
              className={selected?._id === p._id ? "active" : ""}
            >
              {p.name}
            </li>
          ))}
        </ul>
      </aside>

      <main className="board">
        {selected ? (
          <>
            <header className="board-header">
              <h2>{selected.name}</h2>
              <div className="actions">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="New task title"
                />
                <button onClick={createTask}>Add</button>
                <button onClick={summarize}>AI Summary</button>
                <button onClick={ask}>AI Q&A</button>
              </div>
            </header>

            <div className="columns">
              {columns.map((col) => (
                <div
                  key={col}
                  className="column"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => onDrop(e, col)}
                >
                  <h3>{col}</h3>
                  {tasks
                    .filter((t) => t.status === col)
                    .map((t) => (
                      <div
                        key={t._id}
                        className="task-card"
                        draggable
                        onDragStart={(e) => onDragStart(e, t._id)}
                      >
                        {t.title}
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <p>Select a project to view its tasks</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
