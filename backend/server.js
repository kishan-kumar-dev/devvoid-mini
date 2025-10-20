import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Project from "./models/Project.js";
import Task from "./models/Task.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ Gemini AI helper
async function callGemini(prompt) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });

    const data = await response.json();
    console.log("Gemini response:", data);

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
    return { text };
  } catch (err) {
    console.error("Gemini API error:", err);
    return { text: "AI request failed" };
  }
}

// ✅ Project routes
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/projects", async (req, res) => {
  try {
    const p = await Project.create(req.body);
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Task routes
app.get("/api/projects/:projectId/tasks", async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/projects/:projectId/tasks", async (req, res) => {
  try {
    const t = await Task.create({
      ...req.body,
      projectId: req.params.projectId,
    });
    res.json(t);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  try {
    const t = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(t);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ AI Routes
app.post("/api/projects/:projectId/summarize", async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId });
    const text = tasks.map((t) => `• ${t.title} (${t.status})`).join("\n");
    const prompt = `Summarize this project:\n${text}`;
    const ai = await callGemini(prompt);
    res.json(ai);
  } catch (err) {
    console.error("Summarize error:", err);
    res.json({ text: "AI summarization failed." });
  }
});

app.post("/api/projects/:projectId/ask", async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId });
    const text = tasks.map((t) => `• ${t.title} (${t.status})`).join("\n");
    const prompt = `Project info:\n${text}\n\nQuestion: ${req.body.question}`;
    const ai = await callGemini(prompt);
    res.json(ai);
  } catch (err) {
    console.error("AI question error:", err);
    res.json({ text: "AI question failed." });
  }
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
