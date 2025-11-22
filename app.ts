import express from "express";
import mongoose from "mongoose";

import userRouter from "./src/router/user/user.router";
import taskRouter from "./src/router/task.router";
import { authRouter } from "./src/router/user/auth.routers";
import cookieParser from "cookie-parser";
import CategoryRouter from "./src/router/category.router";
import cors from "cors";
import dotvenv from "dotenv";

mongoose
  .connect("mongodb://localhost:27017/taskDB")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


dotvenv.config();

const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);
app.use("/api/category",CategoryRouter)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("server done http://localhost:5000");
});
