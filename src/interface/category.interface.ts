import mongoose from "mongoose";
import { Types } from "mongoose";

export interface Category{
  _id: Types.ObjectId,
  name: string,
  color?:string,
createdAt:Date;

}