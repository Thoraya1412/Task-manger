import express from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../handlers/category.handlers";

const CategoryRouter = express.Router();

CategoryRouter.post("/", createCategory);
CategoryRouter.get("/", getCategories);
CategoryRouter.get("/:id", getCategoryById);
CategoryRouter.put("/:id", updateCategory);
CategoryRouter.delete("/:id", deleteCategory);

export default CategoryRouter;
