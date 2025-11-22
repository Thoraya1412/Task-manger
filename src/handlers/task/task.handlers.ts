import { Request, Response } from "express";
import TaskModel from "../../model/task.model";

// Create a new task
export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, dueDate, userId, categoryId } = req.body;

    // تأكد إن البيانات الأساسية موجودة
    if (!title || !userId) {
      return res.status(400).json({ message: "Title and userId are required" });
    }

    // التحقق لو نفس العنوان موجود لنفس المستخدم
    const existingTask = await TaskModel.findOne({ title, userId });
    if (existingTask) {
      return res.status(400).json({ message: "Task already exists for this user" });
    }
  

    if (existingTask) {
      return res.status(400).json({
        message: "Task already exists for this user",
        task: existingTask,
      });
    }

    //  Create and save new task
    const newTask = new TaskModel({
      title,
      description,
      dueDate,
      userId,
      categoryId,
    });

    await newTask.save();

    res.status(201).json({
      message: "Task created successfully",
      task: newTask,
    });
  } catch (error: any) {
    console.error(" Error creating task:", error);
    res.status(500).json({
      message: "An error occurred while creating the task",
      error: error.message,
    });
  }
};


// Get all tasks with category populated
export const getTasks = async (req: Request, res: Response) => {
  try {
    const userId = req.userId; // تأكد من أنك عندك middleware يحط userId
    const tasks = await TaskModel.find({ userId }).populate("categoryId"); // جلب اسم التصنيف
    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ message: "Error fetching tasks" });
  }
};


//  Get task by ID
export const getTaskById = async (req: Request, res: Response) => {
  try {
    const task = await TaskModel.findById(req.params.id).populate("categoryId");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error: any) {
    console.error(" Error fetching task:", error);
    res.status(500).json({
      message: "Failed to fetch task",
      error: error.message,
    });
  }
};

//  Update task
export const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updatedTask = await TaskModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error: any) {
    console.error(" Error updating task:", error);
    res.status(500).json({
      message: "Failed to update task",
      error: error.message,
    });
  }
};

// Delete task
export const deleteTask = async (req: Request, res: Response) => {
  try {
    const deletedTask = await TaskModel.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting task:", error);
    res.status(500).json({
      message: "Failed to delete task",
      error: error.message,
    });
  }
};
