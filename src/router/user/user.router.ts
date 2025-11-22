import { Router } from "express";
import { createUser } from "../../handlers/user/user.handlers";

import {
  getUsers,
  updateUser,
  deleteUser,
} from "../../handlers/user/user.handlers";

const userRouter = Router();
userRouter.post("/", createUser);
userRouter.get("/", getUsers);
userRouter.put("/:id", updateUser);
userRouter.delete("/:id", deleteUser);
export default userRouter;
