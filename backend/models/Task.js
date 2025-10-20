import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
  title: String,
  description: String,
  status: String, // "To Do", "In Progress", "Done"
});

export default mongoose.model("Task", taskSchema);
