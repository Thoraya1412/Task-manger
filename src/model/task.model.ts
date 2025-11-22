import mongoose, { Schema } from "mongoose";
import { Task } from "../interface/task.interface";

const TaskSchema: Schema<Task> = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
    dueDate: { type: Date },
     createdAt:{ type: Date, default: Date.now},
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
   categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  },
  { timestamps: true } // يضيف createdAt و updatedAt تلقائيًا
);

const TaskModel = mongoose.model<Task>("Task", TaskSchema);
export default TaskModel;
