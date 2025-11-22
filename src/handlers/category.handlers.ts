import { Request, Response } from "express";
import { CategoryModel } from "../model/category.model";

// Create a new category
export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, color } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({ message: "Category name is required" });
    }

    //  Check if the category already exists
    const existingCategory = await CategoryModel.findOne({ name: name.trim() });
    if (existingCategory) {
      return res.status(400).json({ message: " Category already exists" });
    }

    const newCategory = new CategoryModel({ name: name.trim(), color });
    await newCategory.save();

    res.status(201).json({
      message: "Category created successfully",
      category: newCategory,
    });
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).json({ message: " Error creating category" });
  }
};

//  Get all categories
export const getCategories = async (_req: Request, res: Response) => {
  try {
    const categories = await CategoryModel.find().sort({ createdAt: -1 }); // Sort by newest first
    res.status(200).json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ message: "Error fetching categories" });
  }
};

// Get a single category by ID
export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const category = await CategoryModel.findById(id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json(category);
  } catch (error) {
    console.error("Error fetching category:", error);
    res.status(500).json({ message: " Error fetching category" });
  }
};

//  Update category
export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updatedCategory = await CategoryModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedCategory) {
      return res.status(404).json({ message: " Category not found" });
    }

    res.status(200).json({
      message: " Category updated successfully",
      category: updatedCategory,
    });
  } catch (error) {
    console.error("Error updating category:", error);
    res.status(500).json({ message: "Error updating category" });
  }
};

//  Delete category
export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deletedCategory = await CategoryModel.findByIdAndDelete(id);

    if (!deletedCategory) {
      return res.status(404).json({ message: " Category not found" });
    }

    res.status(200).json({ message: " Category deleted successfully" });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).json({ message: " Error deleting category" });
  }
};
