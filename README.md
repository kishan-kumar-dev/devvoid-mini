
---

# DevVoid Round 1 – Project & Task Management System with AI

## 📌 Overview

This is a **Project & Task Management System** (Trello-like Kanban board) built with the **MERN stack** and integrated with **Gemini AI**.

**Features:**

* Create, read, update, delete **projects**
* Create, read, update, delete **tasks/cards** within projects
* Organize tasks into **columns**: To Do, In Progress, Done
* **Drag & drop** functionality for tasks
* **AI-powered assistant**:

  * Summarize all tasks in a project
  * Ask questions about tasks/cards

This project fulfills the **DevVoid Round 1 Software Engineer Assignment** requirements.

---

## 🗂 Project Structure

```
devvoid-mini/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── models/
│       ├── Project.js
│       └── Task.js
│
└── frontend/
    ├── package.json
    ├── src/
    │   ├── App.js
    │   └── App.css
    └── public/
        └── index.html
```

---

## ⚙️ Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js + Express.js
* **Database:** MongoDB (local or Atlas)
* **AI Integration:** Gemini API
* **Other Libraries:** Axios, CORS, dotenv, Mongoose

---

## 🔧 Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

4. Start the backend server:

```bash
node server.js
```

* Backend runs at `http://localhost:5000`

---

## 🔧 Frontend Setup

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with:

```
REACT_APP_API=http://localhost:5000/api
```

4. Start the frontend:

```bash
npm start
```

* Frontend runs at `http://localhost:3000`

---

## 🚀 Features

### Project Management

* Create new projects
* View all projects
* Select a project to see tasks

### Task Management

* Create tasks/cards
* Update status (To Do, In Progress, Done)
* Drag & drop tasks between columns

### AI Features

* **Summarize project tasks:** Generates an AI summary of all tasks
* **Ask questions about tasks:** Get AI responses for project-related queries

---

## 💾 Data Persistence

* All projects and tasks are stored in MongoDB
* Tasks are linked to their respective projects
* Data persists across sessions

---

## 🎨 UI/UX

* Responsive design for desktop and mobile
* Sidebar navigation for projects
* Kanban board for task management
* Clear visual indicators for drag-and-drop

---