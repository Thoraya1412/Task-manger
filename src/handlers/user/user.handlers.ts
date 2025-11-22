import { Request, Response } from "express";
import UserModel from "../../model/user.models";

// Create a new user
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    console.log(" Received data:", req.body);

    //  Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: " User already exists",
        user: existingUser,
      });
    }

    // Create new user
    const newUser = new UserModel({ name, email, password, role });
    await newUser.save();

    res.status(201).json({
      message: "User created successfully",
      user: newUser,
    });
  } catch (error: any) {
    console.error(" Error creating user:", error);
    res.status(500).json({
      message: " An error occurred while creating the user",
      error: error.message,
    });
  }
};

// Get all users
export const getUsers = async (_req: Request, res: Response) => {
  try {
    const users = await UserModel.find().sort({ createdAt: -1 }); // newest first
    res.status(200).json(users);
  } catch (error: any) {
    console.error(" Error fetching users:", error);
    res.status(500).json({
      message: " Failed to fetch users",
      error: error.message,
    });
  }
};

// Update user
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updatedUser = await UserModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: " User not found" });
    }

    res.status(200).json({
      message: " User updated successfully",
      user: updatedUser,
    });
  } catch (error: any) {
    console.error(" Error updating user:", error);
    res.status(500).json({
      message: " Failed to update user",
      error: error.message,
    });
  }
};

//  Delete user
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deletedUser = await UserModel.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: " User not found" });
    }

    res.status(200).json({ message: " User deleted successfully" });
  } catch (error: any) {
    console.error(" Error deleting user:", error);
    res.status(500).json({
      message: " Failed to delete user",
      error: error.message,
    });
  }
};
