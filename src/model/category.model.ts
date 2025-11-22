import mongoose,{Schema} from "mongoose";
import { Category } from "../interface/category.interface";

const CategorySchema = new Schema<Category>(
  {
    name: { type: String, required: true, trim: true },
    color: { type: String, default: "#2196F3" }, 
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true, // يضيف createdAt و updatedAt تلقائيًا
  }
);

// إنشاء الـ Model
export const CategoryModel = mongoose.model<Category>("Category", CategorySchema);
