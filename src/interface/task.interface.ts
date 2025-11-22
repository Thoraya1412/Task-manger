import { Types } from "mongoose";

export interface Task  {
  _id: Types.ObjectId;
  title: string;
  description?: string;
  status: "pending" | "completed";
  createdAt: Date;
  dueDate?: Date; // ملاحظة: اسم الحقل الصحيح dueDate مش dueData
  categoryId?: Types.ObjectId; // علاقة اختيارية مع Category
  userId: Types.ObjectId; // علاقة واحدة فقط مع المستخدم (مش Array)
}

